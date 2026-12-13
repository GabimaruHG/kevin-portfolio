(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.PortfolioCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function normalizeHex(value) {
    const raw = String(value || "").trim().replace(/^#/, "");
    const hex = raw.length === 3 ? raw.split("").map((c) => c + c).join("") : raw;
    if (!/^[0-9a-f]{6}$/i.test(hex)) throw new Error("Use uma cor hexadecimal válida de seis dígitos.");
    return hex.match(/.{2}/g).map((part) => parseInt(part, 16) / 255);
  }

  function luminance(hex) {
    const [r, g, b] = normalizeHex(hex).map((channel) =>
      channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    );
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function contrastRatio(foreground, background) {
    const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
    return (values[0] + 0.05) / (values[1] + 0.05);
  }

  function kinematics(points, fps, scale = 1) {
    if (!Array.isArray(points) || points.length < 2) throw new Error("Adicione ao menos dois pontos.");
    if (!Number.isFinite(fps) || fps <= 0 || !Number.isFinite(scale) || scale <= 0) throw new Error("FPS e escala precisam ser maiores que zero.");
    const elapsed = (points.length - 1) / fps;
    const first = points[0];
    const last = points[points.length - 1];
    const displacement = Math.hypot(last.x - first.x, last.y - first.y) * scale;
    const path = points.slice(1).reduce((sum, point, index) => sum + Math.hypot(point.x - points[index].x, point.y - points[index].y) * scale, 0);
    const averageSpeed = path / elapsed;
    const segmentSpeeds = points.slice(1).map((point, index) => Math.hypot(point.x - points[index].x, point.y - points[index].y) * scale * fps);
    const acceleration = segmentSpeeds.length > 1 ? (segmentSpeeds.at(-1) - segmentSpeeds[0]) / elapsed : 0;
    return { elapsed, displacement, path, averageSpeed, averageAcceleration: acceleration };
  }

  function filterTickets(tickets, query = "", status = "all") {
    const needle = String(query).trim().toLocaleLowerCase("pt-BR");
    return tickets.filter((ticket) => {
      const matchesText = !needle || `${ticket.id} ${ticket.title} ${ticket.area}`.toLocaleLowerCase("pt-BR").includes(needle);
      return matchesText && (status === "all" || ticket.status === status);
    });
  }

  function cartTotal(items) {
    return items.reduce((total, item) => total + Number(item.price) * Number(item.quantity || 1), 0);
  }

  return { normalizeHex, luminance, contrastRatio, kinematics, filterTickets, cartTotal };
});
