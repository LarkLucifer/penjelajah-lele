const WA_NUMBER = "6281285960577";

export function getWhatsappProductUrl(productTitle: string): string {
  const message = `Halo tim Penjelajah Lele Nusantara, saya tertarik untuk memesan ${productTitle}. Boleh minta informasi lebih lanjut terkait harga dan ketersediaan?`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getWhatsappGeneralUrl(): string {
  const message = "Halo tim Penjelajah Lele Nusantara, saya ingin berkonsultasi mengenai budidaya lele dan produk yang tersedia.";
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}
