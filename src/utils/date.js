function anlikTarih() {
    const simdi = new Date();
    const yil = simdi.getFullYear();
    const ay = String(simdi.getMonth() + 1).padStart(2, '0');
    const gun = String(simdi.getDate()).padStart(2, '0');
    const saat = String(simdi.getHours()).padStart(2, '0');
    const dakika = String(simdi.getMinutes()).padStart(2, '0');
    return `${gun}-${ay}-${yil}-${saat}:${dakika}`;
}

function sonTeslimTarihi(gunSayisi) {
    const simdi = new Date();
    gunSayisi = parseInt(gunSayisi, 10);
    simdi.setDate(simdi.getDate() + gunSayisi);
    const yil = simdi.getFullYear();
    const ay = String(simdi.getMonth() + 1).padStart(2, '0');
    const gun = String(simdi.getDate()).padStart(2, '0');
    return `${gun}-${ay}-${yil}-23:59`;
}

module.exports = {
    anlikTarih,
    sonTeslimTarihi
};  