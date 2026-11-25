<script lang="ts">
  import { ISSUES_URL, REPO_URL } from '../report';
  import { UNSEEN_WEIGHT, WEIGHT_FACTOR } from '../weights';
  import { app } from '../app.svelte';

  const factor = (n: number) => `×${n}`;
</script>

<div class="page">
  <h1>About</h1>
  <p class="intro">Konjugator3000 is a free, open-source app to practise Spanish and Italian verb conjugation.</p>

  <section class="box">
    <h2>Suggestions and mistakes</h2>
    <p>
      The code and the verb data are on GitHub. Suggestions are welcome, and if you find a wrong conjugation or a
      missing variant, report it there so it can be fixed for everyone.
    </p>
    <div class="links">
      <a class="btn" href={ISSUES_URL} target="_blank" rel="noopener noreferrer">Report a mistake or suggest something</a>
      <a class="btn" href={REPO_URL} target="_blank" rel="noopener noreferrer">Open the repository</a>
    </div>
    <p class="hint">
      After a quiz, every wrong or passable answer has a <strong>Report</strong> link that fills in the question for you.
      Reporting needs a free GitHub account.
    </p>
  </section>

  <section class="box">
    <h2>Grading</h2>
    <dl class="grades">
      <dt class="is-correct">Correct</dt>
      <dd>Matches an accepted answer. Capitals and extra spaces don't matter, and when several forms are accepted (<i>hablara</i> / <i>hablase</i>), any of them counts.</dd>
      <dt class="is-passable">Passable</dt>
      <dd>Right except for the accents: <i>salio</i> for <i>salió</i>, <i>perche</i> for <i>perché</i>.</dd>
      <dt class="is-wrong">Wrong</dt>
      <dd>Anything else. The results show the expected answer.</dd>
    </dl>
  </section>

  <section class="box">
    <h2>Which questions come back</h2>
    <p>
      Every verb, tense and person combination has its own weight, and questions are drawn at random: the heavier one is,
      the more likely it shows up. After each quiz, the weight of every answered question changes:
    </p>
    <ul class="factors">
      <li><span class="grade is-wrong">Wrong</span> comes back about twice as often <span class="mono dim">{factor(WEIGHT_FACTOR.wrong)}</span></li>
      <li><span class="grade is-passable">Passable</span> comes back a bit more often <span class="mono dim">{factor(WEIGHT_FACTOR.passable)}</span></li>
      <li><span class="grade is-correct">Correct</span> comes back less often <span class="mono dim">{factor(WEIGHT_FACTOR.correct)}</span></li>
      <li>Questions you've never had start slightly ahead, so new material shows up <span class="mono dim">{factor(UNSEEN_WEIGHT)}</span></li>
    </ul>
    <p class="hint">
      The <button type="button" class="link" onclick={() => (app.view = 'progress')}>Progress</button> page lists the
      questions that are hardest for you right now.
    </p>
  </section>

  <section class="box">
    <h2>Typing accents</h2>
    <p>
      No accent keys? Type the letter, then press <kbd>↑</kbd> to cycle through its accented forms (<i>e → è → é</i> in
      Italian, <i>u → ú → ü</i> in Spanish) and <kbd>↓</kbd> to go back. On a phone, hold a letter on the keyboard to pick
      its accent.
    </p>
    <p><kbd>Enter</kbd> moves to the next field, and <kbd>Ctrl</kbd> + <kbd>Enter</kbd> validates the quiz.</p>
  </section>

  <section class="box">
    <h2>Your data</h2>
    <p>
      Your progress stays in this browser and is never sent anywhere. To keep it safe or move it to another device,
      export a backup from the Progress page and import it on the other device.
    </p>
    <p>The app works offline once loaded, and you can install it from your browser's menu or address bar.</p>
  </section>
</div>

<style>
  .page {
    max-width: 820px;
    margin: 0 auto;
    padding: 28px 32px 64px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  h1 {
    font-size: 24px;
    font-weight: 600;
  }
  .intro {
    margin: -4px 0 4px;
    color: var(--subtle);
  }
  h2 {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 8px;
  }
  .box {
    padding: 18px 20px;
    border-radius: var(--radius);
    border: 1px solid var(--line);
    background: var(--card);
    font-size: 14px;
    line-height: 1.6;
  }
  .box p {
    margin: 0 0 10px;
  }
  .box p:last-child {
    margin-bottom: 0;
  }
  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 4px 0 12px;
  }
  .links a {
    display: inline-flex;
    align-items: center;
    text-decoration: none;
    color: var(--ink);
  }
  .grades {
    display: grid;
    grid-template-columns: 90px minmax(0, 1fr);
    gap: 8px 12px;
    margin: 0;
  }
  .grades dt {
    font-weight: 600;
    color: var(--s-fg);
  }
  .grades dd {
    margin: 0;
  }
  .factors {
    margin: 0 0 10px;
    padding-left: 18px;
  }
  .factors li {
    margin: 2px 0;
  }
  .factors .grade {
    font-weight: 600;
    color: var(--s-fg);
  }
  .dim {
    margin-left: 6px;
    color: var(--muted);
  }
  .link {
    padding: 0;
    border: none;
    background: none;
    font: inherit;
    color: var(--accent);
    text-decoration: underline;
  }
  @media (max-width: 640px) {
    .page {
      padding: 24px 16px 48px;
    }
    .grades {
      grid-template-columns: 1fr;
      gap: 2px;
    }
    .grades dd {
      margin-bottom: 8px;
    }
  }
</style>
