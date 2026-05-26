export default function useSendWhatsapp() {
  // Nomor WhatsApp Anda (format internasional tanpa tanda '+')
  const WHATSAPP_NUMBER = "6283194086388";

  // Fungsi untuk mengarahkan ke WhatsApp saat membeli kelas
  const handleBuyCourse = (courseTitle, coursePrice) => {
    const message = `Halo AkselUp, saya tertarik untuk membeli kelas:\n\n* Kursus:* ${courseTitle}\n* Harga:* ${coursePrice}\n\nMohon informasi langkah pembayaran selanjutnya. Terima kasih!`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  // Fungsi untuk mengarahkan ke WhatsApp saat konsultasi karir
  const handleCareerConsultation = () => {
    const message = `Halo AkselUp, saya ingin melakukan *Konsultasi Karir* untuk memilih kelas digital yang cocok untuk saya.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  return { handleBuyCourse, handleCareerConsultation }
}