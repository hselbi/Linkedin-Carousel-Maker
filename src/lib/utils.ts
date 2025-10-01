// svg to png

export const svgToPng = async (svg: string) => {
  const url = getSvgUrl(svg);
  const result = await svgUrlToPng(url);
  URL.revokeObjectURL(url);
  return result;
};

// blob to png
export const blobToPng = async (url: string) => {
  const result = await svgUrlToPng(url);
  return result;
};

// get svg url
export const getSvgUrl = (svg: string) => {
  return URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
};

const scale = window.devicePixelRatio || 1;

const svgUrlToPng = async (svgUrl: string) => {
  let res: (png: string) => void, rej: (error: Error) => void;

  const promise = new Promise(
    (resolve, reject) => ([res, rej] = [resolve, reject])
  );
  const svgImage = document.createElement("img");
  const hiddenRenderer = document.getElementById("hidden-renderer");
  if (hiddenRenderer) {
    hiddenRenderer.appendChild(svgImage);
  }
  svgImage.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(svgImage.clientWidth * scale);
    canvas.height = Math.round(svgImage.clientHeight * scale);
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(svgImage, 0, 0, canvas.width, canvas.height);
      ctx.scale(scale, scale);
      const png = canvas.toDataURL("image/png");
      res(png);
      if (hiddenRenderer) {
        hiddenRenderer.removeChild(svgImage);
      }
    }
    svgImage.onerror = () => {
      rej(new Error("Failed to load SVG image"));
      if (hiddenRenderer) {
        hiddenRenderer.removeChild(svgImage);
      }
    };
  };
  svgImage.src = svgUrl;
  return promise;
};
