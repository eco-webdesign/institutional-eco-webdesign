/**
 * Notebook do motor 3D da Eco Webdesign.
 * Carrega o modelo, a tampa, a tela em vídeo e o encaixe no platô.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { urlArquivo } from '../../lib/url-arquivo.js';
import { carregarTextura } from '../../gl/textura.js';

function criarVideo(projeto) {
  const video = document.createElement('video');
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.crossOrigin = 'anonymous';
  video.src = urlArquivo(projeto.video);
  video.setAttribute('data-notebook-video', '');
  video.style.cssText = 'position:fixed;left:-9999px;width:320px;height:180px;opacity:0.01;pointer-events:none';
  document.body.appendChild(video);
  const iniciar = () => video.play().catch(() => {});
  video.addEventListener('loadeddata', iniciar, { once: true });
  iniciar();
  return video;
}

function garantirUvTela(tela) {
  if (!tela?.isMesh || tela.geometry.attributes.uv) return;
  const pos = tela.geometry.attributes.position;
  tela.geometry.computeBoundingBox();
  const caixa = tela.geometry.boundingBox;
  const tamanho = new THREE.Vector3();
  caixa.getSize(tamanho);
  const eixos = ['x', 'y', 'z'].sort((a, b) => tamanho[b] - tamanho[a]);
  const eixoU = eixos[0];
  const eixoV = eixos[1];
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const ponto = { x: pos.getX(i), y: pos.getY(i), z: pos.getZ(i) };
    uv[i * 2] = tamanho[eixoU] > 0 ? (ponto[eixoU] - caixa.min[eixoU]) / tamanho[eixoU] : 0;
    uv[i * 2 + 1] = tamanho[eixoV] > 0 ? (ponto[eixoV] - caixa.min[eixoV]) / tamanho[eixoV] : 0;
  }
  tela.geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

export function criarNotebook() {
  const raiz = new THREE.Group();
  let modelo = null;
  let tampa = null;
  let tela = null;
  let sombra = null;
  let video = null;
  let textura = null;
  let canvas = null;
  let ctx = null;

  function anexar(cena) {
    if (!cena) {
      throw new Error('Notebook: falta a cena.');
    }
    cena.add(raiz);
  }

  function definirVideo(projeto) {
    if (!projeto?.video) {
      throw new Error('Notebook: falta o vídeo do projeto.');
    }
    if (video) {
      video.pause();
      video.remove();
    }
    video = criarVideo(projeto);
    if (textura) textura.dispose();
    canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 800;
    ctx = canvas.getContext('2d');
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    textura = new THREE.CanvasTexture(canvas);
    textura.colorSpace = THREE.SRGBColorSpace;
    if (tela) {
      tela.material = new THREE.MeshBasicMaterial({ map: textura, toneMapped: false, color: 0xffffff });
    }
  }

  async function carregar({ cena, pedestalY, aoPasso, projeto }) {
    if (!cena) {
      throw new Error('Notebook: falta a cena.');
    }
    const gltf = await new GLTFLoader().loadAsync(urlArquivo('assets/webgl/notebook/macbook-timblewee.glb'));
    if (typeof aoPasso === 'function') aoPasso();
    modelo = gltf.scene;
    modelo.scale.setScalar(4.32);
    tampa = modelo.getObjectByName('lid');
    tela = modelo.getObjectByName('screen');
    garantirUvTela(tela);
    raiz.add(modelo);
    raiz.rotation.set(0.04, 0.22, 0.01);
    raiz.updateMatrixWorld(true);
    const caixa = new THREE.Box3().setFromObject(modelo);
    raiz.userData.baseY = pedestalY - caixa.min.y + 0.08;
    raiz.position.set(0.04, raiz.userData.baseY, 0.02);

    const canvasSombra = document.createElement('canvas');
    canvasSombra.width = 128;
    canvasSombra.height = 128;
    const ctxSombra = canvasSombra.getContext('2d');
    const gradiente = ctxSombra.createRadialGradient(64, 64, 8, 64, 64, 60);
    gradiente.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
    gradiente.addColorStop(0.55, 'rgba(0, 0, 0, 0.22)');
    gradiente.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctxSombra.fillStyle = gradiente;
    ctxSombra.fillRect(0, 0, 128, 128);
    sombra = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 1.7),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(canvasSombra), transparent: true, depthWrite: false })
    );
    sombra.rotation.x = -Math.PI / 2;
    sombra.position.set(0.04, pedestalY + 0.03, 0.18);
    cena.add(sombra);

    const ibl = await carregarTextura('assets/webgl/notebook/studio_ibl.png', THREE.SRGBColorSpace);
    ibl.mapping = THREE.EquirectangularReflectionMapping;
    cena.environment = ibl;
    cena.environmentIntensity = 0.22;
    if (typeof aoPasso === 'function') aoPasso();
    definirVideo(projeto);
  }

  function aplicarTampa(abertura) {
    if (!tampa) return;
    tampa.rotation.x = -1.92 * abertura;
  }

  function ajustar(maria, pedestalY, picoPoytara) {
    if (!modelo) return;
    modelo.scale.setScalar(maria ? 4.08 : 6.55);
    raiz.rotation.set(maria ? 0.04 : 0.26, maria ? 0.34 : 0.28, maria ? 0.01 : -0.026);
    raiz.position.y = 0;
    raiz.updateMatrixWorld(true);
    const caixa = new THREE.Box3().setFromObject(modelo);
    raiz.userData.baseY = maria
      ? pedestalY - caixa.min.y + 0.46
      : picoPoytara - caixa.min.y + 0.56;
    raiz.position.set(maria ? 0.04 : 0.02, raiz.userData.baseY, maria ? -0.32 : 0.06);
    if (sombra) {
      sombra.position.set(raiz.position.x, pedestalY + 0.04, maria ? -0.2 : 0.12);
      sombra.scale.set(maria ? 0.7 : 1.15, maria ? 0.7 : 0.82, 1);
      sombra.material.opacity = maria ? 1 : 0.42;
      sombra.visible = true;
    }
  }

  function tingirMaria(ligado) {
    if (!modelo) return;
    modelo.traverse((obj) => {
      if (!obj.isMesh || obj === tela) return;
      if (!obj.userData.poytaraMat) obj.userData.poytaraMat = obj.material;
      if (ligado) {
        if (!obj.userData.mariaMat) {
          const origem = obj.userData.poytaraMat;
          const mats = Array.isArray(origem) ? origem : [origem];
          const tingidos = mats.map((mat) => {
            const proximo = mat.clone();
            if (proximo.color) proximo.color.lerp(new THREE.Color(0x9eb8d0), 0.38);
            if ('metalness' in proximo) proximo.metalness = Math.min(0.72, (proximo.metalness ?? 0.35) + 0.08);
            if ('roughness' in proximo) proximo.roughness = Math.max(0.22, (proximo.roughness ?? 0.45) - 0.04);
            if (proximo.emissive) proximo.emissive.lerp(new THREE.Color(0x1a3048), 0.35);
            return proximo;
          });
          obj.userData.mariaMat = Array.isArray(origem) ? tingidos : tingidos[0];
        }
        obj.material = obj.userData.mariaMat;
      } else {
        obj.material = obj.userData.poytaraMat;
      }
    });
  }

  function aplicarTela(maria) {
    if (!tela?.material?.color) return;
    tela.material.toneMapped = !maria;
    tela.material.color.set(maria ? 0xffffff : 0xc5d4e6);
  }

  function poseScroll(maria, aproximacao) {
    raiz.rotation.y = (maria ? 0.34 : 0.28) * (1 - aproximacao);
    raiz.rotation.x = (maria ? 0.04 : 0.26) * (1 - aproximacao * 0.7);
    raiz.rotation.z = (maria ? 0.01 : -0.026) * (1 - aproximacao);
  }

  function flutuar(tempo, maria, pedestalY) {
    raiz.position.y = (raiz.userData.baseY || pedestalY) + Math.sin(tempo * (maria ? 0.7 : 1.25)) * (maria ? 0.025 : 0.08);
  }

  function atualizarVideo(maria) {
    if (!textura || !video || video.readyState < 2) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    ctx.fillStyle = maria ? 'rgba(6, 14, 22, 0.18)' : 'rgba(8, 18, 32, 0.22)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    textura.needsUpdate = true;
  }

  return {
    raiz,
    anexar,
    carregar,
    definirVideo,
    aplicarTampa,
    ajustar,
    tingirMaria,
    aplicarTela,
    poseScroll,
    flutuar,
    atualizarVideo,
    get pronto() {
      return Boolean(modelo);
    }
  };
}
