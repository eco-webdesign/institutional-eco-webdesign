import { Euler, Quaternion } from 'three';
const euler = new Euler();
export function orientation(yaw, pitch, bank = 0, out = new Quaternion()) {
  return out.setFromEuler(euler.set(pitch,yaw,bank,'YXZ'));
}
