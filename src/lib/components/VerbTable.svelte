<script lang="ts">
  import { app } from '../app.svelte';
  import { normalize, stripAccents } from '../grading';
  import type { Verb } from '../types';

  let query = $state('');
  const groupLabel = $derived(new Map((app.data?.groups ?? []).map((g) => [g.id, g.label])));
  // The Model column only shows for languages whose data gives models.
  const hasModel = $derived(app.groupVerbs.some((v) => v.model));

  type SortKey = 'inf' | 'model';
  let sort = $state<{ key: SortKey; dir: 1 | -1 }>({ key: 'inf', dir: 1 });
  const sortKey = $derived<SortKey>(sort.key === 'model' && !hasModel ? 'inf' : sort.key);

  function sortBy(key: SortKey) {
    sort = sortKey === key ? { key, dir: sort.dir === 1 ? -1 : 1 } : { key, dir: 1 };
  }

  const shown = $derived.by(() => {
    const q = stripAccents(query);
    const found = q
      ? app.groupVerbs.filter(
          (v) =>
            stripAccents(v.inf).includes(q) ||
            normalize(v.en).includes(normalize(query)) ||
            (v.model !== undefined && stripAccents(v.model).includes(q))
        )
      : app.groupVerbs;
    // Alphabetical in the language's own order (ñ after n), ignoring accents and case.
    const collator = new Intl.Collator(app.settings.lang, { sensitivity: 'base' });
    const byInf = (a: Verb, b: Verb) => collator.compare(a.inf, b.inf);
    const { dir } = sort;
    return found.slice().sort((a, b) => {
      if (sortKey === 'inf') return dir * byInf(a, b);
      // By model, then by infinitive; verbs without a model go last.
      if (!a.model || !b.model) return (a.model ? -1 : b.model ? 1 : 0) || byInf(a, b);
      return dir * collator.compare(a.model, b.model) || byInf(a, b);
    });
  });

  const arrow = (key: SortKey) => (sortKey === key ? (sort.dir === 1 ? '↑' : '↓') : '');
  const sortLabel = (key: SortKey, name: string) =>
    sortKey === key && sort.dir === 1 ? `Sort by ${name}, Z to A` : `Sort by ${name}, A to Z`;
</script>

<section>
  <div class="head">
    <div>
      <h1>{app.data?.name} verbs</h1>
      <p class="hint">{app.verbs.length} of {app.groupVerbs.length} selected · untick any verb you want to leave out</p>
    </div>
    <div class="tools">
      <label class="sr-only" for="verb-search">Search verbs</label>
      <input
        id="verb-search"
        class="text-input"
        type="search"
        placeholder={hasModel ? 'Search a verb, meaning or model…' : 'Search a verb or meaning…'}
        bind:value={query}
      />
      <button type="button" class="btn" onclick={() => app.setVerbs(shown.map((v) => v.inf), true)}>All</button>
      <button type="button" class="btn" onclick={() => app.setVerbs(shown.map((v) => v.inf), false)}>None</button>
    </div>
  </div>

  {#if app.groupVerbs.length === 0}
    <p class="empty">Select a verb group on the left to see its verbs.</p>
  {:else}
    <div class="table" class:has-model={hasModel}>
      <div class="row header">
        <span aria-hidden="true">Use</span>
        <button type="button" class="sort" class:active={sortKey === 'inf'} onclick={() => sortBy('inf')} title={sortLabel('inf', 'infinitive')}>
          Infinitive<span class="arrow" aria-hidden="true">{arrow('inf')}</span>
        </button>
        {#if hasModel}
          <button type="button" class="sort" class:active={sortKey === 'model'} onclick={() => sortBy('model')} title={sortLabel('model', 'model')}>
            Model<span class="arrow" aria-hidden="true">{arrow('model')}</span>
          </button>
        {/if}
        <span aria-hidden="true">English</span><span aria-hidden="true">Group</span>
      </div>
      <ul>
        {#each shown as v (v.inf)}
          <li>
            <label class="row">
              <input type="checkbox" checked={!app.isExcluded(v.inf)} onchange={() => app.toggleVerb(v.inf)} />
              <span class="mono inf">
                {v.inf}{#if v.pp}<span class="pp" title="Irregular past participle">pp</span>{/if}
              </span>
              {#if hasModel}<span class="mono model">{v.model ?? ''}</span>{/if}
              <span class="en">{v.en}</span>
              <span class="badge">{groupLabel.get(v.group) ?? v.group}</span>
            </label>
          </li>
        {:else}
          <li class="empty">No verb matches “{query}”.</li>
        {/each}
      </ul>
    </div>
  {/if}
</section>

<style>
  .head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 16px;
    flex-wrap: wrap;
    margin-bottom: 16px;
  }
  h1 {
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.01em;
    margin-bottom: 4px;
  }
  .tools {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
  .tools input {
    width: 280px;
    max-width: 100%;
  }
  .table {
    border: 1px solid var(--divider);
    border-radius: var(--radius);
    overflow: hidden;
    background: var(--card);
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .row {
    display: grid;
    grid-template-columns: 48px minmax(0, 1fr) minmax(0, 1.4fr) 150px;
    gap: 12px;
    align-items: center;
    padding: 9px 16px;
  }
  .has-model .row {
    grid-template-columns: 48px minmax(0, 1fr) minmax(0, 0.9fr) minmax(0, 1.4fr) 150px;
  }
  label.row {
    border-top: 1px solid var(--divider);
    cursor: pointer;
  }
  label.row:hover {
    background: var(--accent-soft);
  }
  .header {
    background: var(--panel);
    font-size: 12px;
    font-weight: 600;
    color: var(--muted);
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .sort {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    justify-self: start;
    padding: 0;
    border: none;
    background: none;
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    color: inherit;
  }
  .sort:hover,
  .sort.active {
    color: var(--ink);
  }
  .arrow {
    min-width: 1ch;
    color: var(--accent);
  }
  .model {
    font-size: 14px;
    color: var(--subtle);
  }
  .pp {
    margin-left: 8px;
    padding: 0 5px;
    border: 1px solid var(--line);
    border-radius: 4px;
    font-size: 11px;
    font-weight: 400;
    color: var(--muted);
    vertical-align: 2px;
  }
  input[type='checkbox'] {
    width: 16px;
    height: 16px;
    margin: 0;
    accent-color: var(--accent);
  }
  .inf {
    font-size: 15px;
    font-weight: 500;
  }
  .en {
    font-size: 14px;
    color: var(--subtle);
  }
  .badge {
    white-space: nowrap;
    justify-self: start;
    font-size: 12px;
    padding: 1px 8px;
    border-radius: 6px;
    border: 1px solid var(--line);
    color: var(--muted);
  }
  .empty {
    padding: 24px 16px;
    color: var(--muted);
  }
  @media (max-width: 640px) {
    .row {
      grid-template-columns: 32px minmax(0, 1fr) minmax(0, 1.2fr);
    }
    .has-model .row {
      grid-template-columns: 32px minmax(0, 1fr) minmax(0, 0.9fr) minmax(0, 1.2fr);
    }
    .badge,
    .header span:last-child {
      display: none;
    }
  }
</style>
