const {
  loadBaileys: loadBaileys
} = require("../baileys");
let downloadMediaMessageFn;
const Base = require("./Base");
const {
  createWriteStream: createWriteStream
} = require("fs-extra");
const {
  join: join
} = require("path");
const {
  TEMP_DIR: TEMP_DIR
} = require("../constant");
const {
  getStoredMessage: getStoredMessage
} = require("../db/msgstore");
class ReplyMessage extends Base {
  constructor(client, rawMessage) {
    super(client);
    if (rawMessage) {
      this._patch(rawMessage);
    }
  }
  _patch(rawMessage) {
    const messageTypes = {
      imageType: "imageMessage",
      isNotNull: function (stickerMessageWrapper, audioMessageWrapper) {
        return stickerMessageWrapper !== audioMessageWrapper;
      },
      videoType: "videoMessage",
      isDefined: function (stickerMessageWrapper, audioMessageWrapper) {
        return stickerMessageWrapper !== audioMessageWrapper;
      },
      callFunction: function (imageMessageWrapper, videoMessageWrapper) {
        return imageMessageWrapper(videoMessageWrapper);
      },
      divide: function (stickerMessageWrapper, audioMessageWrapper) {
        return stickerMessageWrapper / audioMessageWrapper;
      },
      stickerType: "stickerMessage",
      audioType: "audioMessage",
      documentType: "documentMessage",
      conversationType: "conversation",
      extendedTextType: "extendedTextMessage"
    };
    this.key = rawMessage.key;
    this.id = rawMessage.key.id;
    this.jid = rawMessage.participant;
    this.msg = rawMessage.message[rawMessage.type];
    switch (rawMessage.type) {
      case messageTypes.imageType:
        const imageMessageWrapper = {
          key: rawMessage.key,
          message: rawMessage.message
        };
        this.message = imageMessageWrapper;
        this.text = messageTypes.isNotNull(null, this.msg.caption) ? this.msg.caption : "";
        this.mimetype = this.msg.mimetype;
        this.height = this.msg.height;
        this.width = this.msg.width;
        this.image = true;
        break;
      case messageTypes.videoType:
        const videoMessageWrapper = {
          key: rawMessage.key,
          message: rawMessage.message
        };
        this.message = videoMessageWrapper;
        this.text = messageTypes.isDefined(null, this.msg.caption) ? this.msg.caption : "";
        this.mimetype = this.msg.mimetype;
        this.height = this.msg.height;
        this.width = this.msg.width;
        this.seconds = this.msg.seconds;
        this.length = this.msg.fileLength ? messageTypes.callFunction(isNaN, this.msg.fileLength) ? messageTypes.divide(this.msg.fileLength.low, 1000000) : this.msg.fileLength : 0;
        this.video = true;
        this.ptt = true;
        break;
      case messageTypes.stickerType:
        const stickerMessageWrapper = {
          key: rawMessage.key,
          message: rawMessage.message
        };
        this.message = stickerMessageWrapper;
        this.animated = this.msg.isAnimated;
        this.mimetype = this.msg.mimetype;
        this.sticker = true;
        break;
      case messageTypes.audioType:
        const audioMessageWrapper = {
          key: rawMessage.key,
          message: rawMessage.message
        };
        this.message = audioMessageWrapper;
        this.mimetype = this.msg.mimetype;
        this.seconds = this.msg.seconds;
        this.ptt = this.msg.ptt;
        this.audio = true;
        break;
      case messageTypes.documentType:
        const documentMessageWrapper = {
          key: rawMessage.key,
          message: rawMessage.message
        };
        this.message = documentMessageWrapper;
        this.mimetype = this.msg.mimetype;
        this.image = /image/.test(this.msg.mimetype) && !/image\/gif/.test(this.msg.mimetype);
        this.video = /video/.test(this.msg.mimetype) || /image\/gif/.test(this.msg.mimetype);
        this.audio = /audio/.test(this.msg.mimetype);
        this.pdf = /application\/pdf/.test(this.msg.mimetype);
        break;
      case messageTypes.conversationType:
      case messageTypes.extendedTextType:
        const textMessageWrapper = {
          key: rawMessage.key,
          message: rawMessage.message
        };
        this.message = textMessageWrapper;
        this.text = rawMessage.text ? rawMessage.text : "";
        this.txt = true;
        break;
      default:
        this.text = rawMessage.text || "";
        this.message = {
          key: rawMessage.key,
          message: rawMessage.message
        };
    }
    delete this.msg;
    this.type = rawMessage.type;
    return super._patch(rawMessage);
  }
  async downloadMediaMessage() {
    const helpers = {
      invoke: function (o) {
        return o();
      },
      callWithArgs: function (o, p, q) {
        return o(p, q);
      },
      bufferMode: "buffer"
    };
    downloadMediaMessageFn ||= (await helpers.invoke(loadBaileys)).downloadMediaMessage;
    return await helpers.callWithArgs(downloadMediaMessageFn, this.message, helpers.bufferMode);
  }
  async getOriginal() {
    const helpers = {
      callWithArgs: function (o, p, q) {
        return o(p, q);
      }
    };
    return (await helpers.callWithArgs(getStoredMessage, this.client.levanterId, this.id)) || this.message;
  }
  async getStickerAudio() {
    const {
      message: originalMessage
    } = await this.getOriginal();
    return originalMessage.audioStickerMessage?.message.stickerMessage.audioMessage;
  }
  async downloadStickerAudio() {
    const helpers = {
      invoke: function (p) {
        return p();
      },
      callWithArgs: function (p, q, r) {
        return p(q, r);
      },
      bufferMode: "buffer"
    };
    const stickerAudio = await this.getStickerAudio();
    if (stickerAudio) {
      downloadMediaMessageFn ||= (await helpers.invoke(loadBaileys)).downloadMediaMessage;
      return await helpers.callWithArgs(downloadMediaMessageFn, {
        key: this.key,
        message: {
          audioMessage: stickerAudio
        }
      }, helpers.bufferMode);
    }
  }
  async downloadAndSaveMediaMessage(fileName) {
    downloadMediaMessageFn ||= (await loadBaileys()).downloadMediaMessage;
    const mediaStream = await downloadMediaMessageFn(this.message, "stream");
    const fileExtension = this.mimetype?.split(";")[0].split("/")[1] || "bin";
    const filePath = join(TEMP_DIR, `${fileName}_${this.id || Date.now()}.${fileExtension}`);
    const writeStream = createWriteStream(filePath);
    return new Promise((resolve, reject) => {
      mediaStream.pipe(writeStream);
      writeStream.on("finish", () => resolve(filePath));
      writeStream.on("error", reject);
    });
  }
}
module.exports = ReplyMessage;
