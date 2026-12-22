export type StackModule = {
  title: string;
  badge: string;
};

export async function renderStackCard(modules: StackModule[]) {
  const width = 1200;
  const height = 630;
  const scale = 2;
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  ctx.scale(scale, scale);

  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, "#111317");
  bg.addColorStop(1, "#181b21");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(214, 224, 240, 0.08)";
  ctx.lineWidth = 1;
  for (let x = 40; x < width; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 36; y < height; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  ctx.strokeStyle = "rgba(125, 211, 252, 0.28)";
  ctx.beginPath();
  ctx.ellipse(860, 250, 260, 92, -0.35, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "rgba(245, 158, 11, 0.22)";
  ctx.beginPath();
  ctx.ellipse(860, 250, 320, 118, -0.18, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(186, 230, 253, 0.45)";
  ctx.beginPath();
  ctx.ellipse(600, 760, 620, 180, 0, Math.PI, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(214, 224, 240, 0.18)";
  ctx.strokeRect(24, 24, width - 48, height - 48);

  ctx.fillStyle = "#7dd3fc";
  ctx.font = "600 18px Inter, sans-serif";
  ctx.fillText("FOREIGNSCALES // BUILDER STACK", 64, 86);

  ctx.fillStyle = "#e8eef7";
  ctx.font = "600 42px Inter, sans-serif";
  ctx.fillText("Selected modules", 64, 142);

  const shown = modules.slice(0, 6);
  shown.forEach((module, index) => {
    const y = 188 + index * 58;
    ctx.fillStyle = "rgba(34, 38, 47, 0.92)";
    roundRect(ctx, 64, y, 700, 48, 12);
    ctx.fill();
    ctx.strokeStyle = "rgba(214, 224, 240, 0.14)";
    ctx.stroke();
    ctx.fillStyle = "#7dd3fc";
    ctx.font = "600 13px Inter, sans-serif";
    ctx.fillText(module.badge.toUpperCase(), 84, y + 20);
    ctx.fillStyle = "#e8eef7";
    ctx.font = "560 20px Inter, sans-serif";
    ctx.fillText(module.title, 84, y + 40);
  });

  ctx.fillStyle = "rgba(232, 238, 247, 0.72)";
  ctx.font = "500 18px Inter, sans-serif";
  ctx.fillText(`${modules.length} modules`, 860, 430);
  ctx.fillStyle = "#7dd3fc";
  ctx.font = "600 16px Inter, sans-serif";
  ctx.fillText("PLANNER + SWARM READY", 860, 458);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 16px Inter, sans-serif";
  ctx.fillText("foreignscales.github.io  ·  @Foreignscales", 64, 582);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((value) => (value ? resolve(value) : reject(new Error("PNG export failed"))), "image/png");
  });
  return { blob, dataUrl: canvas.toDataURL("image/png") };
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
