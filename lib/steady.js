// Keeps the video steady on the picture, and in place when the picture is lost.
// Positions are stored relative to the room (using the phone's motion sensor), so turning the
// phone doesn't drag the video along. Without a motion sensor it stays where it was on screen.
window.Steady = (() => {
  // Call inside a tap: iPhones show a permission question.
  async function askMotion() {
    const D = window.DeviceOrientationEvent;
    if (D && D.requestPermission) { try { return await D.requestPermission() === 'granted'; } catch { return false; } }
    return !!D;
  }

  function create(THREE) {
    const { Quaternion, Vector3, Euler, Matrix4 } = THREE, rad = Math.PI / 180;
    const phone = new Quaternion(), frame = new Quaternion();   // phone direction now / when the camera frame was read
    const back = new Quaternion(-Math.SQRT1_2, 0, 0, Math.SQRT1_2), spin = new Quaternion(), zAxis = new Vector3(0, 0, 1), euler = new Euler();
    addEventListener('deviceorientation', e => {
      if (e.alpha === null || e.beta === null || e.gamma === null) return;
      const turn = screen.orientation?.angle ?? window.orientation ?? 0;
      euler.set(e.beta * rad, e.alpha * rad, -e.gamma * rad, 'YXZ');
      phone.setFromEuler(euler).multiply(back).multiply(spin.setFromAxisAngle(zAxis, -turn * rad));
    });

    // One per picture.
    function track(group) {
      group.matrixAutoUpdate = false; group.visible = false;
      const pos = new Vector3(), rot = new Quaternion(), size = new Vector3(1, 1, 1);      // smoothed
      const goalPos = new Vector3(), goalRot = new Quaternion();                            // latest measured
      const p = new Vector3(), q = new Quaternion(), s = new Vector3(), inv = new Quaternion();
      let has = false, odd = 0;
      return {
        see(matrix) {
          matrix.decompose(p, q, s);
          if (![p.x, p.y, p.z, q.w, s.x].every(Number.isFinite)) return;
          p.applyQuaternion(frame); q.premultiply(frame);
          // A blurred frame can give one wild reading. Believe a big jump only once it persists.
          if (has && (q.angleTo(goalRot) > 0.45 || p.distanceTo(goalPos) > 0.25 * goalPos.length()) && ++odd < 4) return;
          odd = 0; goalPos.copy(p); goalRot.copy(q); size.copy(s);
          if (!has) { pos.copy(p); rot.copy(q); has = true; }
        },
        draw(dt) {
          if (!has) return;
          // Small differences are shake: smooth them a lot. Large ones are movement: follow quickly.
          const off = Math.max(pos.distanceTo(goalPos) / (size.x * 0.06), rot.angleTo(goalRot) / 0.12);
          const k = 1 - Math.exp(-dt / (off > 1 ? 0.04 : 0.16 - 0.12 * off));
          pos.lerp(goalPos, k); rot.slerp(goalRot, k);
          inv.copy(phone).invert();
          group.matrix.compose(p.copy(pos).applyQuaternion(inv), q.copy(rot).premultiply(inv), size);
          group.matrixWorldNeedsUpdate = true; group.visible = true;
        },
        hide() { has = false; odd = 0; group.visible = false; },
        get shown() { return has; },
      };
    }
    return { track, frameRead: () => frame.copy(phone) };
  }
  return { askMotion, create };
})();
