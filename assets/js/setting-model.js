// Tạo thông tin thiệp nhà trai / nhà gái từ dữ liệu gốc config-setting.js của trang Setting.
// Không đụng tới DOM để có thể test bằng node (tests/setting-model.test.js).
(function (root) {
  const SIDES = ["groom", "bride"];
  const ORIENTATIONS = ["portrait", "landscape", "square"];
  const BACKUP_FORMAT = "wedding-setting-backup";

  // Tiệc cưới (reception) / lễ cưới (ceremony) của 1 nhà: mỗi cái có địa chỉ, link bản đồ, ảnh bản đồ (QR) riêng.
  // Tiệc cưới: địa chỉ nơi tổ chức tiệc. Lễ cưới: địa chỉ nhà.
  // showMap / showImage = hiện nút bản đồ (link) / ảnh bản đồ trên thiệp, mặc định ẩn.
  function defaultPlace() {
    return { title: "", time: "", address: "", mapUrl: "", showMap: false, image: "", showImage: false };
  }

  function defaultFamily(key) {
    return {
      enabled: true,
      // false = thiệp nhà này chỉ hiện tiệc, lễ của nhà mình, không mang thông tin/vị trí nhà kia.
      showOtherFamily: true,
      label: key === "groom" ? "Nhà trai" : "Nhà gái",
      invitationTitle: "",
      dates: { weddingDate: "", coverDate: "", displayDate: "" },
      reception: defaultPlace(),
      ceremony: defaultPlace()
    };
  }

  function defaultModel() {
    return {
      couple: { groomName: "", brideName: "" },
      music: { enabled: true, src: "" },
      text: {
        coverEyebrow: "",
        openButton: "",
        heroEyebrow: "",
        heroDescription: "",
        invitationEyebrow: "",
        invitationDescription: "",
        eventEyebrow: "",
        eventTitle: "",
        albumEyebrow: "",
        albumTitle: "",
        giftEyebrow: "",
        giftTitle: "",
        giftDescription: "",
        bankTitle: "",
        thanksTitle: "",
        thanksMessage: ""
      },
      // background / wave để trống = dùng ảnh mặc định trong style.css.
      images: { cover: "", couple: "", gift: "", background: "", wave: "" },
      ui: {
        autoScroll: true,
        albumLimit: 0,
        // false = ảnh nền hiện đúng màu, không phủ lớp kem làm dịu.
        backgroundOverlay: true,
        sections: {
          home: true,
          story: true,
          invitation: true,
          event: true,
          album: true,
          gift: true,
          rsvp: false,
          thanks: true
        },
        blocks: { countdown: true, bankInfo: true }
      },
      album: [],
      bank: { bankName: "", accountOwner: "", accountNumber: "" },
      families: { groom: defaultFamily("groom"), bride: defaultFamily("bride") }
    };
  }

  // Chỉ lấy các key có trong khuôn mẫu, để model luôn đủ trường và không mang theo trường lạ.
  function fill(template, value) {
    if (Array.isArray(template)) return Array.isArray(value) ? value : template;
    if (template && typeof template === "object") {
      const result = {};
      const source = value && typeof value === "object" ? value : {};
      Object.keys(template).forEach(key => {
        result[key] = fill(template[key], source[key]);
      });
      return result;
    }
    if (value === undefined || value === null) return template;
    if (typeof template === "number") return Number(value) || 0;
    if (typeof template === "boolean") return Boolean(value);
    return String(value);
  }

  // Dữ liệu đọc từ config-setting.js, bổ sung trường còn thiếu bằng giá trị mặc định.
  function normalizeModel(data) {
    const model = fill(defaultModel(), data);
    // orientation: "portrait" | "landscape" | "square", "" = thiệp tự đo theo ảnh.
    model.album = model.album.map(item => ({
      src: (item && item.src) || "",
      alt: (item && item.alt) || "",
      orientation: ORIENTATIONS.includes(item && item.orientation) ? item.orientation : ""
    }));
    // Bản cũ chỉ có 1 địa chỉ / link bản đồ / ảnh bản đồ cho mỗi nhà, dùng cho cả tiệc lẫn lễ: chép sang cả 2.
    SIDES.forEach(side => {
      const old = data && data.families && data.families[side];
      if (!old || typeof old !== "object") return;
      ["address", "mapUrl", "image"].forEach(key => {
        if (typeof old[key] !== "string") return;
        [model.families[side].reception, model.families[side].ceremony].forEach(place => {
          if (!place[key]) place[key] = old[key];
        });
      });
    });
    return model;
  }

  // Link / ảnh bản đồ đang ẩn thì không đưa vào thiệp (bản deploy cũng không publish ảnh đó).
  function placeFrom(place) {
    return {
      title: place.title,
      time: place.time,
      address: place.address,
      mapUrl: place.showMap ? place.mapUrl : "",
      image: place.showImage ? place.image : ""
    };
  }

  function eventFromFamily(key, family) {
    return {
      key,
      label: family.label,
      reception: placeFrom(family.reception),
      ceremony: placeFrom(family.ceremony)
    };
  }

  // Nhận diện hướng ảnh theo kích thước thật. Gần vuông (lệch dưới 10%) tính là vuông.
  function orientationOf(width, height) {
    if (!width || !height) return "";
    const ratio = width / height;
    if (Math.abs(ratio - 1) < 0.1) return "square";
    return ratio > 1 ? "landscape" : "portrait";
  }

  // Thiệp nhà nào thì tên và thông tin nhà đó đứng trước.
  // Nhà nào tắt thiệp: thiệp đó chỉ còn cờ enabled=false (không mang dữ liệu), thiệp còn lại ẩn thông tin nhà đó.
  // showOtherFamily=false: thiệp nhà đó chỉ có lễ của nhà mình.
  function buildConfig(model, side) {
    const other = side === "groom" ? "bride" : "groom";
    const own = model.families[side];
    if (!own.enabled) return { side, enabled: false };

    const names = side === "groom"
      ? [model.couple.groomName, model.couple.brideName]
      : [model.couple.brideName, model.couple.groomName];
    const coupleText = names.join(" & ");

    return {
      side,
      siteTitle: `Thiệp Cưới - ${coupleText}`,
      description: `Thiệp cưới online của ${coupleText}.`,
      couple: { ...model.couple },
      dates: { ...own.dates },
      music: { ...model.music },
      text: { ...model.text, invitationTitle: own.invitationTitle },
      images: { ...model.images },
      ui: {
        ...model.ui,
        sections: { ...model.ui.sections },
        blocks: { ...model.ui.blocks }
      },
      events: (own.showOtherFamily ? [side, other] : [side])
        .filter(key => model.families[key].enabled)
        .map(key => eventFromFamily(key, model.families[key])),
      album: model.album.map(item => ({ src: item.src, alt: item.alt, orientation: item.orientation })),
      bank: { ...model.bank }
    };
  }

  function serializeConfig(config) {
    return "// File này được tạo khi deploy (scripts/build-site.js) từ dữ liệu Setting. Sửa bằng trang Setting, không sửa tay.\n"
      + "// Mọi đường dẫn ảnh/nhạc tính từ thư mục gốc của project, ví dụ: assets/images/abc.jpg\n"
      + "window.WEDDING_CONFIG = " + JSON.stringify(config, null, 2) + ";\n";
  }

  function serializeSetting(model) {
    return "// Dữ liệu gốc của trang Setting. Khi bấm Lưu, config-groom.js và config-bride.js được tạo lại từ file này.\n"
      + "window.WEDDING_SETTING = " + JSON.stringify(model, null, 2) + ";\n";
  }

  // File trong project (assets/...), không phải link ngoài, không thoát ra ngoài thư mục project.
  function isProjectAsset(path) {
    return typeof path === "string" && /^assets\//.test(path) && !path.split("/").includes("..");
  }

  // Ảnh/nhạc trong project mà dữ liệu đang dùng, để xuất kèm file sao lưu.
  // Ảnh bản đồ của tiệc cưới và lễ cưới 1 nhà (kể cả ảnh đang ẩn).
  function mapImages(family) {
    return [family.reception.image, family.ceremony.image];
  }

  function assetPaths(model) {
    const paths = [
      ...Object.values(model.images),
      model.music.src,
      ...SIDES.flatMap(side => mapImages(model.families[side])),
      ...model.album.map(item => item.src)
    ];
    return [...new Set(paths.filter(isProjectAsset))];
  }

  // File ảnh/nhạc thừa (nút "Dọn file thừa" trong Setting): dữ liệu Setting không dùng và code (html/css/js) không nhắc tới tên file.
  // So sánh không phân biệt hoa/thường (Windows vẫn mở được ảnh gõ sai hoa/thường), nghi ngờ đang dùng thì giữ lại.
  function unusedAssets(model, files, codeText) {
    const used = new Set(assetPaths(model).map(path => path.toLowerCase()));
    const code = codeText.toLowerCase();
    return files.filter(path => !used.has(path.toLowerCase()) && !code.includes(path.split("/").pop().toLowerCase()));
  }

  // File sao lưu: dữ liệu Setting + ảnh/nhạc đang dùng (dạng data URL, key là đường dẫn trong project).
  function serializeBackup(model, files) {
    return JSON.stringify({ format: BACKUP_FORMAT, version: 1, exportedAt: new Date().toISOString(), setting: model, files });
  }

  // Đọc file sao lưu (.json), file .json xuất từ bản trước (chỉ có dữ liệu) hoặc config-setting.js (kể cả của bản cũ).
  // Trả về { model, files }; file không đúng định dạng thì báo lỗi.
  function parseSettingText(text) {
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    let data;
    try {
      data = JSON.parse(text.slice(start, end + 1));
    } catch {
      data = null;
    }
    const isBackup = Boolean(data) && data.format === BACKUP_FORMAT;
    const setting = isBackup ? data.setting : data;
    if (start < 0 || !setting || typeof setting !== "object" || !setting.couple || !setting.families) {
      throw new Error("File không phải dữ liệu Setting (cần file .json đã xuất hoặc config-setting.js).");
    }
    const files = {};
    if (isBackup && data.files && typeof data.files === "object") {
      Object.entries(data.files).forEach(([path, content]) => {
        if (isProjectAsset(path) && typeof content === "string" && content.startsWith("data:")) files[path] = content;
      });
    }
    return { model: normalizeModel(setting), files };
  }

  // Mỗi lần lưu chỉ ghi 1 file dữ liệu gốc. 2 thiệp tự tạo thông tin từ file này khi mở (config-groom.js / config-bride.js),
  // nên không bao giờ lệch nhau. Khi deploy, scripts/build-site.js mới tạo sẵn dữ liệu riêng cho từng thiệp.
  function configFiles(model) {
    return { "assets/js/config-setting.js": serializeSetting(model) };
  }

  const api = { SIDES, ORIENTATIONS, orientationOf, defaultModel, normalizeModel, buildConfig, serializeConfig, serializeSetting, isProjectAsset, mapImages, assetPaths, unusedAssets, serializeBackup, parseSettingText, configFiles };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SettingModel = api;
})(typeof window !== "undefined" ? window : globalThis);
