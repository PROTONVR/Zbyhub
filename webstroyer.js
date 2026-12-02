(() => {
  "use strict";

  const VERSION = "2.3.0";
  const FFMPEG_TIMEOUT_MS = 30000;
  const OUTPUT_FORMATS = {
    mp4: { extension: "mp4", mime: "video/mp4", container: "mp4", audioCodec: "aac" }
  };
  const VIDEO_CODECS = {
    mp4: [{ value: "libx264" }]
  };
  const SIMPLE_OUTPUT_HEIGHTS = [Infinity, 720, 480, 360, 240, 144];
  const VIDEO_QUALITY_SCALES = [1, 0.78, 0.58, 0.4, 0.28, 0.18];
  const AUDIO_CUTOFFS = [22000, 16000, 11000, 7000, 4200, 2200];
  const AUDIO_BITRATES = [128000, 96000, 64000, 32000, 16000, 8000];
  const translations = {
    pl: {
      eyebrow: "Narzędzie do destrukcji wideo",
      title: "Rozwal jakość.<br>Po swojemu. DO PRZESADY",
      subtitle: "Wybierz film, ustaw osobno destrukcję obrazu i dźwięku, a potem pobierz gotowy plik. Całe przetwarzanie odbywa się lokalnie w przeglądarce.",
      preview: "Podgląd źródła",
      waiting: "Oczekiwanie",
      ready: "Gotowy",
      working: "Przetwarzanie",
      noVideo: "Tu pojawi się Twój film",
      dropHint: "Wskaż plik wideo, aby rozpocząć.",
      noFile: "Nie wybrano pliku",
      fileHint: "MP4, WebM, MOV, MKV, AVI i inne formaty obsługiwane przez FFmpeg",
      chooseFile: "Wybierz film",
      chooseAgain: "Wybierz inny film",
      settings: "Ustawienia destrukcji",
      settingsHint: "W trybie prostym maksymalna destrukcja obrazu obniża wysokość do 144p. Destrukcja dźwięku obniża też bitrate — przy poziomie 5 celuje w 8 kb/s, choć kodek może ustawić wyższe minimum. Poziom 0 pozostawia kanał bez zmian.",
      simpleMode: "Tryb prosty",
      advancedMode: "Tryb zaawansowany",
      modeLabel: "Tryb pracy",
      video: "Destrukcja obrazu",
      audio: "Destrukcja dźwięku",
      videoOverdrive: "Overdrive obrazu",
      audioOverdrive: "Overdrive dźwięku",
      clean: "CZYSTO",
      wrecked: "ROZWALONE",
      overdriveOff: "OFF",
      overdriveMax: "MAKS",
      advancedTitle: "Dodatkowe efekty audio",
      bassBoost: "Podbicie basu",
      pitchShift: "Zmiana pitchu",
      audioCrunch: "Przester / crunch",
      effectsNote: "Przester ma limiter szczytów, ale efekty mogą brzmieć ostro — zacznij odsłuch cicho.",
      destroy: "Rozwal jakość",
      cancelExport: "Zatrzymaj eksport",
      preparing: "Przygotowywanie filmu…",
      processing: "Przetwarzanie pliku…",
      finalizing: "Kodowanie pliku…",
      done: "Gotowe",
      download: "Pobierz wynik",
      notice: "Wybrany plik jest przetwarzany lokalnie i nie jest wysyłany na serwer. Czas eksportu zależy od długości filmu, ustawień i wydajności urządzenia. Overdrive dźwięku może być bardzo głośny — ścisz głośniki przed odsłuchem.",
      footerLeft: "Webstroyer · działa lokalnie w Twojej przeglądarce",
      footerRight: "Bez wysyłania plików na serwer",
      footerAuthor: 'Autorem jest nieznany developer "Zbigniew"',
      languageLabel: "Zmień język",
      notVideo: "To nie wygląda na plik wideo.",
      badFile: "Nie udało się odczytać tego pliku wideo. Spróbuj użyć innego formatu.",
      previewUnavailable: "Podgląd nie jest obsługiwany przez przeglądarkę (WS-PREVIEW-001); FFmpeg nadal może przetworzyć plik.",
      unsupported: "Ta przeglądarka nie obsługuje wymaganej funkcji. Spróbuj użyć aktualnej przeglądarki.",
      failed: "Nie udało się przetworzyć filmu. Sprawdź, czy plik jest obsługiwany i spróbuj ponownie.",
      ffmpegUnavailable: "Nie udało się załadować lokalnego silnika FFmpeg.",
      ffmpegLoadTimeout: "FFmpeg nie uruchomił się w ciągu 30 sekund.",
      ffmpegLocalFileHint: "Jeśli otwarto stronę przez file:// w Firefoksie, uruchom start-webstroyer.bat i użyj adresu localhost.",
      ffmpegFailed: "FFmpeg nie mógł utworzyć poprawnego pliku wyjściowego.",
      cancelled: "Eksport został zatrzymany.",
      chimpTitle: "Ups. To nie jest film.",
      chimpMessage: "Wykryto podejrzanie dużo banana. Włączono tryb szympansa.",
      chimpExit: "Wybierz plik wideo, aby wrócić do niszczenia filmów.",
      chimpChimpAlt: "Szympans w naturalnym środowisku",
      chimpGorillaAlt: "Goryl w naturalnym środowisku",
      chimpCredit: "Zdjęcie: Charles J. Sharp · Wikimedia Commons · CC BY-SA 4.0"
    },
    en: {
      eyebrow: "Video destruction tool",
      title: "Destroy the quality.<br>Your way. TOO MUCH",
      subtitle: "Choose a video, set image and audio destruction independently, then download the result. All processing happens locally in your browser.",
      preview: "Source preview",
      waiting: "Waiting",
      ready: "Ready",
      working: "Processing",
      noVideo: "Your video will appear here",
      dropHint: "Choose a video file to get started.",
      noFile: "No file selected",
      fileHint: "MP4, WebM, MOV, MKV, AVI and other formats supported by FFmpeg",
      chooseFile: "Choose video",
      chooseAgain: "Choose another video",
      settings: "Destruction settings",
      settingsHint: "In Simple mode, maximum image destruction lowers output height to 144p. Audio destruction also lowers bitrate — level 5 targets 8 kb/s, though the codec may enforce a higher minimum. Level 0 leaves that channel unchanged.",
      simpleMode: "Simple mode",
      advancedMode: "Advanced mode",
      modeLabel: "Work mode",
      video: "Video destruction",
      audio: "Audio destruction",
      videoOverdrive: "Video overdrive",
      audioOverdrive: "Audio overdrive",
      clean: "CLEAN",
      wrecked: "WRECKED",
      overdriveOff: "OFF",
      overdriveMax: "MAX",
      advancedTitle: "Extra audio effects",
      bassBoost: "Bass boost",
      pitchShift: "Pitch shift",
      audioCrunch: "Distortion / crunch",
      effectsNote: "Distortion has a peak limiter, but effects can sound harsh — start playback quietly.",
      destroy: "Destroy quality",
      cancelExport: "Stop export",
      preparing: "Preparing video…",
      processing: "Processing file…",
      finalizing: "Encoding output…",
      done: "Done",
      download: "Download result",
      notice: "The selected file is processed locally and is never uploaded. Export time depends on video length, settings, and device performance. Audio overdrive can be very loud — lower your speakers before playback.",
      footerLeft: "Webstroyer · runs locally in your browser",
      footerRight: "Your files are never uploaded",
      footerAuthor: 'The author is an unknown developer "Zbigniew"',
      languageLabel: "Change language",
      notVideo: "This does not look like a video file.",
      badFile: "Could not read this video. Try a different format.",
      previewUnavailable: "The browser cannot preview this file (WS-PREVIEW-001); FFmpeg may still be able to process it.",
      unsupported: "This browser does not support a required feature. Try a recent browser.",
      failed: "Could not process the video. Check that the file is supported and try again.",
      ffmpegUnavailable: "The local FFmpeg engine could not be loaded.",
      ffmpegLoadTimeout: "FFmpeg did not start within 30 seconds.",
      ffmpegLocalFileHint: "If this page is open from file:// in Firefox, run start-webstroyer.bat and use its localhost URL.",
      ffmpegFailed: "FFmpeg could not create a valid output file.",
      cancelled: "Export stopped.",
      chimpTitle: "Oops. That's not a video.",
      chimpMessage: "Suspicious banana levels detected. Chimp mode activated.",
      chimpExit: "Choose a video to return to video destruction.",
      chimpChimpAlt: "Chimpanzee in its natural habitat",
      chimpGorillaAlt: "Gorilla in its natural habitat",
      chimpCredit: "Photo: Charles J. Sharp · Wikimedia Commons · CC BY-SA 4.0"
    }
  };
  const animalPhotos = {
    chimpanzee: [
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/013_Alpha_male_chimpanzee_at_Kibale_forest_National_Park_Photo_by_Giles_Laurent.jpg/500px-013_Alpha_male_chimpanzee_at_Kibale_forest_National_Park_Photo_by_Giles_Laurent.jpg",
        page: "https://commons.wikimedia.org/wiki/File:013_Alpha_male_chimpanzee_at_Kibale_forest_National_Park_Photo_by_Giles_Laurent.jpg",
        alt: "chimpChimpAlt"
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Common_chimpanzee_%28Pan_troglodytes_schweinfurthii%29_feeding.jpg/500px-Common_chimpanzee_%28Pan_troglodytes_schweinfurthii%29_feeding.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Common_chimpanzee_(Pan_troglodytes_schweinfurthii)_feeding.jpg",
        alt: "chimpChimpAlt"
      }
    ],
    gorilla: [
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Mountain_gorilla_%28Gorilla_beringei_beringei%29_female_eating_root.jpg/500px-Mountain_gorilla_%28Gorilla_beringei_beringei%29_female_eating_root.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Mountain_gorilla_(Gorilla_beringei_beringei)_female_eating_root.jpg",
        alt: "chimpGorillaAlt"
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Mountain_gorilla_%28Gorilla_beringei_beringei%29_yawn.jpg/500px-Mountain_gorilla_%28Gorilla_beringei_beringei%29_yawn.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Mountain_gorilla_(Gorilla_beringei_beringei)_yawn.jpg",
        alt: "chimpGorillaAlt"
      }
    ]
  };
  const elements = {
    root: document.documentElement,
    fileInput: document.getElementById("fileInput"),
    fileInfo: document.getElementById("fileInfo"),
    chooseLabel: document.getElementById("chooseLabel"),
    video: document.getElementById("sourceVideo"),
    preview: document.getElementById("preview"),
    statusPill: document.getElementById("statusPill"),
    languageButton: document.getElementById("languageButton"),
    modeSwitch: document.getElementById("modeSwitch"),
    simpleMode: document.getElementById("simpleMode"),
    advancedMode: document.getElementById("advancedMode"),
    advancedSettings: document.getElementById("advancedSettings"),
    bassBoost: document.getElementById("bassBoost"),
    pitchShift: document.getElementById("pitchShift"),
    audioCrunch: document.getElementById("audioCrunch"),
    bassBoostValue: document.getElementById("bassBoostValue"),
    pitchShiftValue: document.getElementById("pitchShiftValue"),
    audioCrunchValue: document.getElementById("audioCrunchValue"),
    processButton: document.getElementById("processButton"),
    downloadLink: document.getElementById("downloadLink"),
    progressWrap: document.getElementById("progressWrap"),
    progressBar: document.getElementById("progressBar"),
    progressPercent: document.getElementById("progressPercent"),
    progressStatus: document.getElementById("progressStatus"),
    error: document.getElementById("errorMessage"),
    chimpScene: document.getElementById("chimpScene"),
    videoLevel: document.getElementById("videoLevel"),
    audioLevel: document.getElementById("audioLevel"),
    videoOverdrive: document.getElementById("videoOverdrive"),
    audioOverdrive: document.getElementById("audioOverdrive"),
    videoOverdriveBlock: document.getElementById("videoOverdriveBlock"),
    audioOverdriveBlock: document.getElementById("audioOverdriveBlock"),
    videoLevelName: document.getElementById("videoLevelName"),
    audioLevelName: document.getElementById("audioLevelName"),
    videoOverdriveName: document.getElementById("videoOverdriveName"),
    audioOverdriveName: document.getElementById("audioOverdriveName"),
    chimpPhotoOne: document.getElementById("chimpPhotoOne"),
    chimpPhotoTwo: document.getElementById("chimpPhotoTwo"),
    chimpCreditOne: document.getElementById("chimpCreditOne"),
    chimpCreditTwo: document.getElementById("chimpCreditTwo")
  };
  const state = {
    language: "pl",
    mode: "simple",
    chimpMode: false,
    videoLoadFailed: false,
    sourceUrl: "",
    resultUrl: "",
    ffmpeg: null,
    ffmpegPromise: null,
    phase: "idle",
    cancelRequested: false,
    progress: 0,
    progressKey: "preparing",
    status: "waiting"
  };
  const t = key => translations[state.language][key] || key;
  const selectedFile = () => elements.fileInput.files && elements.fileInput.files[0];
  const currentFormat = () => "mp4";
  const availableCodecs = format => VIDEO_CODECS[format] || [];
  const selectedCodec = () => "libx264";

  function setStatus(status) {
    state.status = status;
    elements.statusPill.className = `pill${status === "ready" ? " ready" : status === "working" ? " working" : ""}`;
    elements.statusPill.textContent = t(status);
  }

  function setProgress(percent, messageKey) {
    state.progress = Math.max(0, Math.min(100, Math.round(percent)));
    state.progressKey = messageKey;
    elements.progressBar.style.width = `${state.progress}%`;
    elements.progressPercent.textContent = `${state.progress}%`;
    elements.progressStatus.textContent = t(messageKey);
  }

  function refreshDownloadLabel() {
    const container = OUTPUT_FORMATS[currentFormat()];
    elements.downloadLink.querySelector("span:last-child").textContent =
      `${t("download")} .${container.extension}`;
  }

  function formatSize(bytes) {
    if (!bytes) return "0 B";
    const units = ["B", "KB", "MB", "GB"];
    const unit = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    return `${(bytes / 1024 ** unit).toFixed(unit ? 1 : 0)} ${units[unit]}`;
  }

  function formatDuration(seconds) {
    if (!Number.isFinite(seconds)) return "--:--";
    return `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;
  }

  function updateFileInfo(file) {
    const title = elements.fileInfo.querySelector("strong");
    const details = elements.fileInfo.querySelector("span");
    title.textContent = file ? file.name : t("noFile");
    title.title = file ? file.name : "";
    if (!file) {
      details.textContent = t("fileHint");
    } else if (state.videoLoadFailed) {
      details.textContent = `${formatSize(file.size)} · ${t("previewUnavailable")}`;
    } else if (elements.video.readyState >= 1) {
      details.textContent = `${formatSize(file.size)} · ${formatDuration(elements.video.duration)}`;
    } else {
      details.textContent = formatSize(file.size);
    }
    elements.chooseLabel.textContent = file ? t("chooseAgain") : t("chooseFile");
  }

  function updateSliderReadouts() {
    const percent = input => `${Math.round(Number(input.value) / Number(input.max) * 100)}%`;
    elements.videoLevelName.textContent = percent(elements.videoLevel);
    elements.audioLevelName.textContent = percent(elements.audioLevel);
    elements.videoOverdriveName.textContent = percent(elements.videoOverdrive);
    elements.audioOverdriveName.textContent = percent(elements.audioOverdrive);
    elements.bassBoostValue.textContent = `${elements.bassBoost.value} dB`;
    elements.pitchShiftValue.textContent = `${Number(elements.pitchShift.value) > 0 ? "+" : ""}${elements.pitchShift.value} st`;
    elements.audioCrunchValue.textContent = `${elements.audioCrunch.value}/5`;
    for (const [slider, block] of [
      [elements.videoLevel, elements.videoOverdriveBlock],
      [elements.audioLevel, elements.audioOverdriveBlock]
    ]) {
      const visible = Number(slider.value) === Number(slider.max);
      block.hidden = !visible;
      block.classList.toggle("overdrive-visible", visible);
    }
  }

  function refreshControls() {
    const file = selectedFile();
    const idle = state.phase === "idle";
    const isEncoding = state.phase === "encoding";
    const canStart = Boolean(file && !state.chimpMode);
    elements.processButton.disabled = isEncoding ? false : !idle || !canStart;
    elements.processButton.lastElementChild.textContent = t(isEncoding ? "cancelExport" : "destroy");
    elements.fileInput.disabled = !idle;
    elements.chooseLabel.setAttribute("aria-disabled", String(!idle));
    elements.simpleMode.disabled = !idle;
    elements.advancedMode.disabled = !idle;
    for (const slider of [
      elements.videoLevel,
      elements.audioLevel,
      elements.videoOverdrive,
      elements.audioOverdrive,
      elements.bassBoost,
      elements.pitchShift,
      elements.audioCrunch
    ]) {
      slider.disabled = !idle;
    }
    if (state.phase !== "idle") setStatus("working");
    else if (canStart) setStatus("ready");
    else setStatus("waiting");
  }

  function renderLanguage() {
    const dictionary = translations[state.language];
    elements.root.lang = state.language;
    for (const element of document.querySelectorAll("[data-i18n]")) {
      const value = dictionary[element.dataset.i18n];
      if (value) element.innerHTML = value;
    }
    elements.languageButton.textContent = state.language === "pl" ? "EN" : "PL";
    elements.languageButton.setAttribute("aria-label", t("languageLabel"));
    elements.modeSwitch.setAttribute("aria-label", t("modeLabel"));
    updateFileInfo(selectedFile());
    refreshDownloadLabel();
    updateSliderReadouts();
    setStatus(state.status);
    setProgress(state.progress, state.progressKey);
    refreshControls();
  }

  function setMode(mode) {
    state.mode = mode;
    state.chimpMode = false;
    elements.root.classList.remove("chimp-mode");
    elements.chimpScene.hidden = true;
    elements.advancedSettings.hidden = mode !== "advanced";
    elements.simpleMode.setAttribute("aria-pressed", String(mode === "simple"));
    elements.advancedMode.setAttribute("aria-pressed", String(mode === "advanced"));
    refreshControls();
  }

  function clearError() {
    elements.error.textContent = "";
    elements.error.classList.remove("visible");
  }

  function appError(code, message, details) {
    const error = new Error(message);
    error.diagnosticCode = code;
    error.details = details || "";
    return error;
  }

  function diagnosticMessage(error) {
    if (error instanceof Error) {
      return error.name && error.name !== "Error"
        ? `${error.name}: ${error.message}`
        : error.message;
    }
    return String(error);
  }

  function showError(error) {
    const code = error && error.diagnosticCode ? error.diagnosticCode : "WS-UNEXPECTED-001";
    const message = error && error.message ? error.message : t("failed");
    const details = error && error.details ? ` — ${error.details}` : "";
    elements.error.textContent = `[${code}] ${message}${details}`;
    elements.error.classList.add("visible");
  }

  function clearResult() {
    if (state.resultUrl) URL.revokeObjectURL(state.resultUrl);
    state.resultUrl = "";
    elements.downloadLink.removeAttribute("href");
    elements.downloadLink.removeAttribute("download");
    elements.downloadLink.classList.remove("visible");
  }

  function isVideoFile(file) {
    return file.type.startsWith("video/") ||
      /\.(mp4|m4v|mov|mkv|avi|webm|ogv|ogg|3gp|mpeg|mpg|mts|m2ts|ts|m2v|wmv|flv)$/i.test(file.name);
  }

  function pickPhoto(photos) {
    return photos[Math.floor(Math.random() * photos.length)];
  }

  function setChimpPhoto(photo, image, credit) {
    image.src = photo.url;
    image.alt = t(photo.alt);
    const creator = document.createElement("a");
    creator.href = photo.page;
    creator.target = "_blank";
    creator.rel = "noopener noreferrer";
    creator.textContent = "Wikimedia Commons";
    const license = document.createElement("a");
    license.href = "https://creativecommons.org/licenses/by-sa/4.0/";
    license.target = "_blank";
    license.rel = "noopener noreferrer";
    license.textContent = "CC BY-SA 4.0";
    credit.replaceChildren(creator, document.createTextNode(" · "), license);
  }

  function renderChimpPhotos() {
    let animals = [pickPhoto(animalPhotos.chimpanzee), pickPhoto(animalPhotos.gorilla)];
    if (Math.random() < 0.5) animals = animals.reverse();
    setChimpPhoto(animals[0], elements.chimpPhotoOne, elements.chimpCreditOne);
    setChimpPhoto(animals[1], elements.chimpPhotoTwo, elements.chimpCreditTwo);
  }

  function enterChimpMode() {
    state.chimpMode = true;
    elements.root.classList.add("chimp-mode");
    elements.chimpScene.hidden = false;
    clearResult();
    elements.video.pause();
    elements.video.removeAttribute("src");
    elements.video.load();
    elements.preview.classList.remove("has-video");
    refreshControls();
    renderChimpPhotos();
  }

  function handleFileChange() {
    const file = selectedFile();
    if (!file || state.phase !== "idle") return;
    if (state.sourceUrl) URL.revokeObjectURL(state.sourceUrl);
    state.sourceUrl = "";
    state.videoLoadFailed = false;
    clearError();
    clearResult();
    elements.video.pause();
    elements.video.removeAttribute("src");
    elements.video.load();
    elements.preview.classList.remove("has-video");
    updateFileInfo(file);
    if (!isVideoFile(file)) {
      enterChimpMode();
      return;
    }
    if (state.chimpMode) setMode(state.mode);
    state.sourceUrl = URL.createObjectURL(file);
    elements.video.src = state.sourceUrl;
    elements.preview.classList.add("has-video");
    refreshControls();
  }

  async function getFFmpeg() {
    if (!window.FFmpegWASM || typeof window.FFmpegWASM.FFmpeg !== "function") {
      throw appError(
        "WS-INIT-001",
        t("ffmpegUnavailable"),
        "FFmpegWASM.FFmpeg is missing; check that assets/ffmpeg/ffmpeg.js loaded."
      );
    }
    if (state.ffmpeg && state.ffmpeg.loaded) return state.ffmpeg;
    if (state.ffmpegPromise) return state.ffmpegPromise;

    const ffmpeg = new window.FFmpegWASM.FFmpeg();
    state.ffmpeg = ffmpeg;
    let timeoutId;
    const timeout = new Promise((_, reject) => {
      timeoutId = window.setTimeout(() => reject(appError(
        "WS-INIT-003",
        t("ffmpegLoadTimeout"),
        `The FFmpeg worker did not answer its LOAD request within 30 seconds. ${t("ffmpegLocalFileHint")}`
      )), FFMPEG_TIMEOUT_MS);
    });
    state.ffmpegPromise = Promise.race([
      Promise.resolve().then(() => ffmpeg.load({
          coreURL: new URL("assets/ffmpeg/ffmpeg-core.js", document.baseURI).href,
          wasmURL: new URL("assets/ffmpeg/ffmpeg-core.wasm", document.baseURI).href
        })),
      timeout
    ]).then(() => ffmpeg).catch(failure => {
      ffmpeg.terminate();
      state.ffmpeg = null;
      state.ffmpegPromise = null;
      if (failure && failure.diagnosticCode) throw failure;
      throw appError("WS-INIT-002", t("ffmpegUnavailable"), diagnosticMessage(failure));
    }).finally(() => window.clearTimeout(timeoutId));
    return state.ffmpegPromise;
  }

  function videoFilter(level) {
    const maxHeight = outputHeight(level);
    const height = Number.isFinite(maxHeight) ? `min(ih\\,${maxHeight})` : "ih";
    const filters = [
      `scale=w='max(2,trunc(iw*${height}/ih/2)*2)':h='max(2,trunc(${height}/2)*2)':flags=neighbor`
    ];
    const qualityScale = VIDEO_QUALITY_SCALES[level];
    if (qualityScale < 1) {
      filters.push(
        `scale=w='max(2,trunc(iw*${qualityScale}/2)*2)':h='max(2,trunc(ih*${qualityScale}/2)*2)':flags=neighbor`,
        `scale=w='max(2,trunc(iw/${qualityScale}/2)*2)':h='max(2,trunc(ih/${qualityScale}/2)*2)':flags=neighbor`
      );
    }
    return filters.join(",");
  }

  function audioFilter(level, overdrive) {
    if (level === 0 && overdrive === 0) return "";
    const filters = [
      `volume=${(20 * Math.log10(1 + overdrive * 5)).toFixed(2)}dB`,
      `acrusher=bits=${Math.max(3, 16 - level * 2 - overdrive * 2)}:mix=${Math.min(1, 0.55 + level * 0.08 + overdrive * 0.1).toFixed(2)}`,
      `bass=g=${overdrive * 4}:f=150`,
      `lowpass=f=${AUDIO_CUTOFFS[level]}:p=1`,
      "acompressor=threshold=-8dB:knee=6dB:ratio=12:attack=3:release=120"
    ];
    if (overdrive > 0) {
      filters.push(`volume=${(20 * Math.log10(Math.max(0.22, 1 - overdrive * 0.12))).toFixed(2)}dB`);
    }
    return filters.join(",");
  }

  function advancedAudioFilter(settings) {
    const filters = [];
    if (settings.bassBoost > 0) {
      filters.push(`bass=g=${settings.bassBoost}:f=100`);
    }
    if (settings.pitchShift !== 0) {
      const pitchRatio = Math.pow(2, settings.pitchShift / 12);
      filters.push(
        "aresample=48000",
        `asetrate=${Math.round(48000 * pitchRatio)}`,
        "aresample=48000",
        `atempo=${(1 / pitchRatio).toFixed(6)}`
      );
    }
    if (settings.audioCrunch > 0) {
      const threshold = 1 - settings.audioCrunch * 0.11;
      filters.push(`asoftclip=type=hard:threshold=${threshold.toFixed(2)}`);
    }
    if (filters.length > 0 || settings.audioOverdrive > 0) {
      filters.push("alimiter=limit=0.95:attack=5:release=50:level=false");
    }
    return filters.join(",");
  }

  function outputArguments(format, codec, settings) {
    const { videoLevel, videoOverdrive, audioLevel, audioOverdrive } = settings;
    const container = OUTPUT_FORMATS[format];
    const args = [
      "-map", "0:v:0",
      "-map", "0:a:0?",
      "-sn", "-dn",
      "-map_metadata", "-1",
      "-vf", videoFilter(videoLevel)
    ];
    const audioEffects = [
      audioFilter(audioLevel, audioOverdrive),
      state.mode === "advanced" ? advancedAudioFilter(settings) : ""
    ].filter(Boolean).join(",");
    args.push("-c:v", codec, "-c:a", container.audioCodec);
    if (audioEffects) args.push("-af", audioEffects);
    const videoDamage = videoLevel + videoOverdrive;
    const targetAudioBitrate = audioBitrate(audioLevel, audioOverdrive, container.audioCodec);
    if (codec === "libx264") {
      const crf = Math.min(45, 18 + Math.round(videoDamage * 2));
      args.push("-preset", "ultrafast", "-pix_fmt", "yuv420p", "-crf", String(crf));
    } else if (codec === "libvpx") {
      const crf = Math.min(45, 10 + Math.round(videoDamage * 3));
      args.push("-deadline", "realtime", "-cpu-used", "8", "-crf", String(crf), "-b:v", "0");
    } else if (codec === "libtheora") {
      args.push("-q:v", String(Math.max(1, 7 - Math.round(videoDamage * 0.6))));
    } else {
      throw appError("WS-SETTINGS-001", t("ffmpegFailed"), `Unsupported video encoder: ${codec}`);
    }
    if (targetAudioBitrate) args.push("-b:a", String(targetAudioBitrate));
    if (format === "mp4") {
      args.push("-tag:v", "avc1", "-brand", "mp42", "-movflags", "+faststart");
    }
    args.push("-f", container.container);
    return args;
  }

  function validateOutput(bytes, format) {
    if (!(bytes instanceof Uint8Array) || bytes.length < 16) {
      throw appError("WS-OUTPUT-002", t("ffmpegFailed"), "FFmpeg returned an empty or non-binary output file.");
    }
    const text = new TextDecoder().decode(bytes.subarray(0, 16));
    if (format === "mp4" && (text.slice(4, 8) !== "ftyp" || text.slice(8, 12) !== "mp42")) {
      throw appError("WS-OUTPUT-003", t("ffmpegFailed"), "Output does not contain the expected MP4 ftyp/mp42 signature.");
    }
    if ((format === "webm" || format === "mkv") &&
        !(bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3)) {
      throw appError("WS-OUTPUT-003", t("ffmpegFailed"), `Output does not contain the expected ${format.toUpperCase()} EBML signature.`);
    }
    if (format === "ogg" && text.slice(0, 4) !== "OggS") {
      throw appError("WS-OUTPUT-003", t("ffmpegFailed"), "Output does not contain the expected OggS signature.");
    }
  }

  async function convertFile(file, format, codec, settings) {
    const container = OUTPUT_FORMATS[format];
    if (!container || !availableCodecs(format).some(option => option.value === codec)) {
      throw appError("WS-SETTINGS-001", t("ffmpegFailed"), `Unsupported format/codec selection: ${format}/${codec}`);
    }
    const ffmpeg = await getFFmpeg();
    const workerFs = window.FFmpegWASM.FFFSType && window.FFmpegWASM.FFFSType.WORKERFS;
    if (!workerFs) {
      throw appError("WS-INPUT-001", t("unsupported"), "FFmpeg WORKERFS is unavailable in this build.");
    }
    const extension = /\.([a-z0-9]{2,5})$/i.exec(file.name);
    const inputExtension = extension ? extension[1].toLowerCase() : "video";
    let inputFile;
    try {
      inputFile = new File([file], `source.${inputExtension}`, {
        type: file.type || "application/octet-stream",
        lastModified: file.lastModified
      });
    } catch (error) {
      throw appError("WS-INPUT-003", t("badFile"), diagnosticMessage(error));
    }
    const inputPath = `/input/source.${inputExtension}`;
    const outputPath = `/output.${container.extension}`;
    const errors = [];
    let directoryCreated = false;
    let mounted = false;
    let result = null;
    let failure = null;
    let stageCode = "WS-FS-001";

    const onProgress = ({ progress }) => {
      if (!Number.isFinite(progress)) return;
      setProgress(1 + Math.floor(Math.max(0, Math.min(1, progress)) * 98), "processing");
    };
    const onLog = ({ message }) => {
      if (/error|invalid|failed/i.test(message)) {
        errors.push(message.trim());
        if (errors.length > 4) errors.shift();
      }
    };
    ffmpeg.on("progress", onProgress);
    ffmpeg.on("log", onLog);
    setProgress(1, "processing");

    try {
      await ffmpeg.createDir("/input");
      directoryCreated = true;
      stageCode = "WS-INPUT-002";
      const mountResult = await ffmpeg.mount(workerFs, { files: [inputFile] }, "/input");
      if (!mountResult) {
        throw appError("WS-INPUT-002", t("failed"), "FFmpeg refused the WORKERFS mount.");
      }
      mounted = true;
      stageCode = "WS-ENCODE-001";
      const args = [
        "-y", "-i", inputPath,
        ...outputArguments(format, codec, settings),
        outputPath
      ];
      const exitCode = await ffmpeg.exec(args);
      if (exitCode !== 0) {
        const logDetails = errors.length ? errors.join(" | ") : "FFmpeg did not provide an error log.";
        throw appError("WS-ENCODE-001", t("ffmpegFailed"), `FFmpeg exit code ${exitCode}. ${logDetails}`);
      }
      stageCode = "WS-OUTPUT-001";
      const bytes = await ffmpeg.readFile(outputPath);
      stageCode = "WS-OUTPUT-002";
      validateOutput(bytes, format);
      stageCode = "WS-OUTPUT-004";
      result = new Blob([bytes], { type: container.mime });
    } catch (error) {
      failure = error && error.diagnosticCode
        ? error
        : appError(
          stageCode,
          t("failed"),
          `${diagnosticMessage(error)}${errors.length ? ` | FFmpeg log: ${errors.join(" | ")}` : ""}`
        );
    }

    const cleanupErrors = [];
    async function cleanup(action) {
      try {
        await action();
      } catch (error) {
        cleanupErrors.push(`${diagnosticMessage(error)}`);
      }
    }
    if (!state.cancelRequested) {
      if (mounted) await cleanup(() => ffmpeg.unmount("/input"));
      if (directoryCreated) await cleanup(() => ffmpeg.deleteDir("/input"));
      await cleanup(async () => {
        const root = await ffmpeg.listDir("/");
        if (root.some(entry => entry.name === outputPath.slice(1) && !entry.isDir)) {
          await ffmpeg.deleteFile(outputPath);
        }
      });
    }
    ffmpeg.off("progress", onProgress);
    ffmpeg.off("log", onLog);

    if (state.cancelRequested) {
      throw appError("WS-CANCEL-001", t("cancelled"), "FFmpeg worker terminated by user request.");
    }
    if (failure) {
      if (cleanupErrors.length) {
        failure.details = `${failure.details ? `${failure.details} | ` : ""}Cleanup [WS-CLEANUP-001]: ${cleanupErrors.join("; ")}`;
      }
      throw failure;
    }
    if (cleanupErrors.length) {
      throw appError("WS-CLEANUP-001", t("failed"), cleanupErrors.join("; "));
    }
    if (!result) throw new Error(t("ffmpegFailed"));
    return result;
  }

  function audioBitrate(level, overdrive, codec) {
    if (level === 0 && overdrive === 0) return undefined;
    const requested = Math.round(AUDIO_BITRATES[level] * Math.pow(0.38, overdrive));
    return Math.max(codec === "libvorbis" ? 48000 : 4000, requested);
  }

  function outputHeight(level) {
    if (state.mode === "simple") return SIMPLE_OUTPUT_HEIGHTS[level];
    return Infinity;
  }

  async function exportVideo() {
    if (state.phase === "encoding") {
      state.cancelRequested = true;
      const ffmpeg = state.ffmpeg;
      state.ffmpeg = null;
      state.ffmpegPromise = null;
      if (ffmpeg) ffmpeg.terminate();
      return;
    }
    const file = selectedFile();
    if (state.phase !== "idle" || !file || state.chimpMode) return;

    const targetFormat = currentFormat();
    const codec = selectedCodec();
    const container = OUTPUT_FORMATS[targetFormat];
    if (!container || !(VIDEO_CODECS[targetFormat] || []).some(option => option.value === codec)) {
      showError(appError(
        "WS-SETTINGS-001",
        t("ffmpegFailed"),
        `Unsupported format/codec selection: ${targetFormat}/${codec || "none"}`
      ));
      return;
    }

    state.phase = "encoding";
    state.cancelRequested = false;
    clearError();
    clearResult();
    elements.progressWrap.classList.add("visible");
    setProgress(0, "preparing");
    refreshControls();
    let successful = false;

    try {
      const settings = {
        videoLevel: Number(elements.videoLevel.value),
        videoOverdrive: Number(elements.videoOverdrive.value),
        audioLevel: Number(elements.audioLevel.value),
        audioOverdrive: Number(elements.audioOverdrive.value),
        bassBoost: Number(elements.bassBoost.value),
        pitchShift: Number(elements.pitchShift.value),
        audioCrunch: Number(elements.audioCrunch.value)
      };
      const output = await convertFile(file, targetFormat, codec, settings);
      if (state.cancelRequested) throw new Error(t("cancelled"));
      try {
        state.resultUrl = URL.createObjectURL(output);
      } catch (error) {
        throw appError("WS-OUTPUT-005", t("ffmpegFailed"), diagnosticMessage(error));
      }
      elements.downloadLink.href = state.resultUrl;
      elements.downloadLink.download =
        `${file.name.replace(/\.[^.]+$/, "") || "video"}_webstroyed.${container.extension}`;
      elements.downloadLink.classList.add("visible");
      setProgress(100, "done");
      successful = true;
    } catch (error) {
      const cancelled = state.cancelRequested;
      const failure = cancelled
        ? appError("WS-CANCEL-001", t("cancelled"), "FFmpeg worker terminated by user request.")
        : error && error.diagnosticCode
          ? error
          : appError("WS-UNEXPECTED-001", t("failed"), diagnosticMessage(error));
      showError(failure);
      setProgress(state.progress, cancelled ? "done" : "preparing");
    } finally {
      state.cancelRequested = false;
      state.phase = "idle";
      refreshControls();
      if (!successful && state.resultUrl) clearResult();
    }
  }

  elements.fileInput.addEventListener("change", handleFileChange);
  elements.video.addEventListener("loadedmetadata", () => {
    state.videoLoadFailed = false;
    updateFileInfo(selectedFile());
    refreshControls();
  });
  elements.video.addEventListener("error", () => {
    state.videoLoadFailed = true;
    updateFileInfo(selectedFile());
    refreshControls();
  });
  elements.languageButton.addEventListener("click", () => {
    state.language = state.language === "pl" ? "en" : "pl";
    renderLanguage();
    document.getElementById("pageVersion").textContent =
      `${state.language === "pl" ? "Wersja strony" : "Page version"}: ${VERSION}`;
  });
  elements.simpleMode.addEventListener("click", () => setMode("simple"));
  elements.advancedMode.addEventListener("click", () => setMode("advanced"));
  elements.processButton.addEventListener("click", exportVideo);
  for (const slider of [
    elements.videoLevel,
    elements.audioLevel,
    elements.videoOverdrive,
    elements.audioOverdrive,
    elements.bassBoost,
    elements.pitchShift,
    elements.audioCrunch
  ]) {
    slider.addEventListener("input", updateSliderReadouts);
  }
  window.addEventListener("beforeunload", () => {
    if (state.sourceUrl) URL.revokeObjectURL(state.sourceUrl);
    if (state.resultUrl) URL.revokeObjectURL(state.resultUrl);
    if (state.ffmpeg) state.ffmpeg.terminate();
  });

  elements.advancedSettings.hidden = true;
  elements.simpleMode.setAttribute("aria-pressed", "true");
  elements.advancedMode.setAttribute("aria-pressed", "false");
  document.title = "Webstroyer: OVERDRIVE";
  document.querySelector(".brand-name").innerHTML =
    'Webstroyer: <span class="brand-overdrive">OVERDRIVE</span>';
  renderLanguage();
})();
