/* global hexo */
'use strict';

/**
 * Pages CMS 發文的日期只有「日」，時間都是 00:00:00，
 * 同一天發的多篇文章就無法分先後。
 * 這裡在建置時，用該文章「第一次被提交到 GitHub 的時間」補上時分秒，
 * 讓後發的文章排在上面。只在文章時間是 00:00:00、且提交日期與文章日期同一天時才會套用，
 * 你手動填了時間或刻意設成別天的文章不受影響。
 */

const { execFileSync } = require('child_process');

hexo.extend.filter.register('before_generate', function () {
  const Post = this.model('Post');
  const baseDir = this.base_dir;
  const tasks = [];

  Post.forEach(post => {
    const d = post.date;
    if (!d || d.hours() || d.minutes() || d.seconds()) return;

    let iso = '';
    try {
      iso = execFileSync('git', ['log', '--diff-filter=A', '--follow', '--format=%aI', '-1', '--', post.full_source],
        { cwd: baseDir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    } catch (e) {
      return;
    }
    if (!iso) return;

    const g = new Date(iso);
    if (isNaN(g)) return;
    if (d.year() !== g.getFullYear() || d.month() !== g.getMonth() || d.date() !== g.getDate()) return;

    const nd = d.clone().hours(g.getHours()).minutes(g.getMinutes()).seconds(g.getSeconds());
    tasks.push(Post.updateById(post._id, { date: nd }));
  });

  return Promise.all(tasks);
});
