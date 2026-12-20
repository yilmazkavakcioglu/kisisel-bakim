// Yedekleme: tüm veri ve fotoğrafları tek bir JSON dosyasına kaydet / geri yükle
(function () {
  KB.act.backup = async () => {
    const photos = await KB.photos.allRaw();
    const data = { app: "kisisel-bakim", v: 1, at: new Date().toISOString(), state: KB.S, photos };
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" }));
    a.download = "kisisel-bakim-yedek-" + KB.dkey() + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    KB.toast("💾 Yedek indirildi");
  };

  KB.act.restore = async (d, el) => {
    const f = el.files[0];
    el.value = "";
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (data.app !== "kisisel-bakim" || !data.state || !data.state.profile) throw new Error("bad");
      const photos = (data.photos || []).filter(p => p && p.id != null && typeof p.img === "string" && p.img.startsWith("data:image/"));
      if (!confirm("Şu anki verilerin yedekteki verilerle DEĞİŞTİRİLECEK. Devam edilsin mi?")) return;
      await KB.photos.clear();
      for (const p of photos) await KB.photos.add(p);
      localStorage.setItem("kb-bakim-v2", JSON.stringify(data.state));
      location.reload();
    } catch (e) { alert("Bu dosya geçerli bir yedek değil."); }
  };
})();
