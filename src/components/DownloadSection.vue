<script setup lang="ts">
import { brandIconPaths, platforms } from '../data/downloads';

const downloadUrl = 'https://github.com/a10044557744998-a11y/Basic-Craft-Launcher/releases';

</script>

<template>
  <section class="download-section section">
    <div class="container">
      <div id="download" class="download-heading">
        <span class="section-kicker">现在开始</span>
        <h2>选择你的平台</h2>
        <p>Windows 版现已可以下载，其他平台还在开发中</p>
      </div>

      <div class="platform-grid">
        <article v-for="platform in platforms" :key="platform.id" class="platform-card">
          <div class="platform-head">
            <div class="platform-icon">
              <svg viewBox="0 0 24 24" role="img" :aria-label="platform.name">
                <title>{{ platform.name }}</title>
                <path :d="brandIconPaths[platform.icon]" />
              </svg>
            </div>
            <div>
              <h3>{{ platform.name }}</h3>
              <p>{{ platform.detail }}</p>
            </div>
          </div>

          <a
            v-if="platform.status === 'available'"
            class="platform-primary"
            :href="downloadUrl"
            target="_blank"
            rel="noreferrer">
            {{ platform.primary.label }}
            <span>
              <svg
                style="height: 20px; position: relative; top: 2px; left: 5px"
                fill="white"
                color="white"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640">
                <path
                  d="M297.4 566.6C309.9 579.1 330.2 579.1 342.7 566.6L502.7 406.6C515.2 394.1 515.2 373.8 502.7 361.3C490.2 348.8 469.9 348.8 457.4 361.3L352 466.7L352 96C352 78.3 337.7 64 320 64C302.3 64 288 78.3 288 96L288 466.7L182.6 361.3C170.1 348.8 149.8 348.8 137.3 361.3C124.8 373.8 124.8 394.1 137.3 406.6L297.3 566.6z" />
              </svg>
            </span>
          </a>

          <button v-else class="platform-primary is-pending" type="button" disabled>
            {{ platform.primary.label }}
          </button>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section {
  padding-top: 100px;
  padding-bottom: 100px;
}
#download {
  scroll-margin-top: 80px;
}
.section-kicker {
  color: var(--blue);
  font-size: 13px;
  letter-spacing: 0.12em;
  font-weight: 700;
  text-transform: uppercase;
}
.download-heading {
  margin-bottom: 45px;
}
.download-heading h2 {
  margin: 10px 0 0;
  font-size: clamp(36px, 4vw, 50px);
  letter-spacing: -0.045em;
  line-height: 1.15;
}
.download-heading > p {
  margin: 14px 0 0;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
}

/* 四张平台卡片：桌面两列，窄屏单列 */
.platform-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  max-width: 960px;
  margin: 0 auto;
  gap: 18px;
}

.platform-card {
  padding: 27px;
  border: 1px solid #dfe5ef;
  border-radius: 17px;
  background: white;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.platform-card:hover {
  border-color: #ccd8ea;
  box-shadow: 0 16px 35px rgba(60, 75, 105, 0.08);
}
.platform-head {
  display: flex;
  align-items: center;
  gap: 15px;
}
.platform-icon {
  width: 50px;
  height: 50px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: #f2f5fa;
  color: #20283a;
}
.platform-icon svg {
  width: 25px;
  height: 25px;
  fill: currentColor;
  stroke: none;
}
/* 线描图标：只描边不填充 */
.platform-head h3 {
  margin: 0 0 4px;
  font-size: 20px;
}
.platform-head p {
  margin: 0;
  color: #9097a5;
  font-size: 11px;
}
.platform-primary {
  width: 100%;
  height: 46px;
  margin-top: 23px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 14px;
  border: none;
  background: var(--blue);
  color: white;
  font-size: 13px;
  font-weight: 700;
  transition: background 0.2s;
}
.platform-primary:hover {
  background: #1f62df;
}
.platform-primary span {
  font-size: 18px;
}
/* 未发布平台：灰底、不可点 */
.platform-primary.is-pending {
  justify-content: center;
  background: #eef2f8;
  color: #8b93a3;
  cursor: not-allowed;
}
.platform-primary.is-pending:hover {
  background: #eef2f8;
}

.download-note {
  width: calc(100% - 48px);
  margin: 25px auto 0;
  color: #4e5b70;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.6;
  text-align: center;
}
.download-note a {
  color: var(--blue);
  font-weight: 800;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.download-note a:hover {
  color: #1f62df;
}

@media (max-width: 820px) {
  .section {
    padding-top: 40px;
    padding-bottom: 40px;
  }
  .platform-grid {
    grid-template-columns: 1fr;
    max-width: 480px;
  }
  .download-note {
    width: calc(100% - 32px);
  }
}
</style>
