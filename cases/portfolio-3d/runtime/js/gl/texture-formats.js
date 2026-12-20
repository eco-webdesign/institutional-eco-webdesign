import { HalfFloatType, UnsignedByteType, RGBAFormat, NearestFilter, LinearFilter } from 'three';

export function targetFormat(renderer, data = false) {
  const hdr = renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float');
  const filter = data ? NearestFilter : LinearFilter;
  return { type: hdr ? HalfFloatType : UnsignedByteType, format: RGBAFormat,
    minFilter: filter, magFilter: filter, generateMipmaps: false };
}
