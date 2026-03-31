/**
 * 文件名处理工具
 */

/**
 * 修复被错误编码的文件名（Latin-1误解析为UTF-8问题）
 * 例如: "æ¹èlogo.jpg" -> "湛蓝logo.jpg"
 */
function fixFilenameEncoding(filename) {
  if (!filename) return filename;
  try {
    // 如果文件名包含乱码特征（æ等Latin-1字符），尝试修复
    if (/[Ã¤Ã©Ã¨Ã¼]/.test(filename) || /æ/.test(filename)) {
      // 方法1: Buffer转换
      const fixed = Buffer.from(filename, 'latin1').toString('utf8');
      if (fixed !== filename && /[\u4e00-\u9fa5]/.test(fixed)) {
        return fixed;
      }
      // 方法2: decodeURIComponent + escape
      try {
        const decoded = decodeURIComponent(escape(filename));
        if (/[\u4e00-\u9fa5]/.test(decoded)) {
          return decoded;
        }
      } catch (e) {
        // ignore
      }
    }
  } catch (e) {}
  return filename;
}

module.exports = {
  fixFilenameEncoding
};
