import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const bundle = readFileSync(new URL('../assets/index-C_N6_LWa.js', import.meta.url), 'utf8');
const listSource = bundle.slice(bundle.indexOf('Cb=({') + 3, bundle.indexOf(',Eb=({'));
const appSource = bundle.slice(bundle.indexOf('function Hb(){'), bundle.indexOf('Kh.createRoot'));

function harness(storage = {}) {
  const slots = new Map();
  let current, index;
  const node = (type, props) => ({ type, props });
  const context = {
    s: { jsx: node, jsxs: node },
    _: {
      useState(initial) {
        const state = slots.get(current);
        const slot = index++;
        if (!(slot in state)) state[slot] = typeof initial === 'function' ? initial() : initial;
        return [state[slot], value => { state[slot] = typeof value === 'function' ? value(state[slot]) : value; }];
      },
      useEffect() {},
      useMemo: fn => fn(),
      useRef: value => ({ current: value })
    },
    localStorage: { getItem: key => storage[key] || null },
    _f: (...args) => { context.syncs.push(args); return Promise.resolve(); },
    syncs: [],
    df: () => null, Vo: [], $o: [], pf: [], sm: [], yi: [],
    console
  };
  for (const match of (listSource + appSource).matchAll(/s\.jsxs?\((\w+),/g)) context[match[1]] = match[1];
  const List = vm.runInNewContext('(' + listSource + ')', context);
  vm.runInNewContext(bundle.slice(bundle.indexOf('function withoutLessonStatus('), bundle.indexOf('function examLessonStyle(')), context);
  const App = vm.runInNewContext(appSource + ';Hb', context);
  return {
    render(name, fn, props) {
      current = name; index = 0;
      if (!slots.has(name)) slots.set(name, []);
      return fn(props);
    },
    unmountList() { slots.delete('list'); },
    App, List, syncs: context.syncs
  };
}

function find(tree, predicate) {
  if (!tree || typeof tree !== 'object') return;
  if (predicate(tree)) return tree;
  for (const child of [tree.props?.children].flat(Infinity)) {
    const result = find(child, predicate);
    if (result) return result;
  }
}
const component = (tree, type) => find(tree, node => node.type === type).props;

test('teacher and other list filters survive detail, append wizard, save and back', () => {
  const h = harness();
  const app = () => h.render('app', h.App);
  component(app(), '_b').setActiveTab('schedules');
  let props = component(app(), 'Cb');
  let list = h.render('list', h.List, props);
  const selects = [];
  const collect = tree => {
    if (!tree || typeof tree !== 'object') return;
    if (tree.type === 'select') selects.push(tree.props);
    [tree.props?.children].flat(Infinity).forEach(collect);
  };
  collect(list);
  selects[2].onChange({ target: { value: 'Soup' } });
  selects[0].onChange({ target: { value: 'Big English 2' } });
  selects[1].onChange({ target: { value: '1x_week' } });
  find(list, node => node.props?.title === '列表表格视图').props.onClick();
  props = component(app(), 'Cb');
  props.onSelectSchedule({ id: 'class-one' });
  h.unmountList();
  component(app(), 'Eb').onBack();
  props = component(app(), 'Cb');
  assert.equal(props.viewState.teacher, 'Soup');
  assert.equal(props.viewState.textbook, 'Big English 2');
  assert.equal(props.viewState.frequency, '1x_week');
  assert.equal(props.viewState.layout, 'table');
  list = h.render('list', h.List, props);
  assert.ok(find(list, node => node.type === 'select' && node.props.value === 'Soup'));

  // Unlock, append through the real app callback, then return from the saved class.
  component(app(), 'kb').onSuccess();
  component(app(), 'Cb').onOpenQuickWizard('class-one');
  h.unmountList();
  component(app(), 'Ab').onSaveSchedule({ id: 'class-one', lessons: [] });
  component(app(), 'Eb').onBack();
  assert.equal(component(app(), 'Cb').viewState.teacher, 'Soup');
  // Cancelling the wizard must also preserve the chosen filters.
  component(app(), 'Cb').onOpenQuickWizard('class-one');
  component(app(), 'Ab').onCancel();
  assert.equal(component(app(), 'Cb').viewState.teacher, 'Soup');
});

test('edited schedules synchronize the updated data and locked edits do not apply', () => {
  const h = harness({
    beavers_gist_id: 'test-gist', beavers_github_token: 'test-token', beavers_auto_sync: 'true',
    beavers_schedules: JSON.stringify([{ id: 'class-one', textbook: 'BE2', lessons: [] }])
  });
  const app = () => h.render('app', h.App);
  component(app(), '_b').setActiveTab('schedules');
  component(app(), 'Cb').onSelectSchedule({ id: 'class-one', lessons: [] });
  const updated = { id: 'class-one', lessons: [{ id: 'new', date: '2026-11-01' }] };
  assert.equal(component(app(), 'Eb').onApplySchedule(updated), false);
  assert.equal(h.syncs.length, 0);
  component(app(), 'kb').onSuccess();
  assert.equal(component(app(), 'Eb').onApplySchedule(updated), true);
  assert.equal(h.syncs.length, 1);
  assert.equal(h.syncs[0][2].schedules[0].lessons[0].id, 'new');
});

test('legacy lesson statuses are ignored and removed from loaded schedules and backup payloads', () => {
  const original = { id: 'class-one', textbook: 'BE2', lessons: [
    { id: 'past', date: '2026-01-01', status: 'scheduled', lessonCode: 'U1L1', topic: '词汇' },
    { id: 'future', date: '2027-01-01', status: 'completed', lessonCode: '复习考试', topic: '考试', note: '保留备注' }
  ] };
  const h = harness({ beavers_schedules: JSON.stringify([original]) });
  const app = () => h.render('app', h.App);
  component(app(), '_b').setActiveTab('schedules');
  const loaded = component(app(), 'Cb').schedules[0];
  assert.equal(loaded.lessons.length, 2);
  assert.ok(loaded.lessons.every(lesson => !('status' in lesson)));
  assert.equal(loaded.lessons[1].note, '保留备注');
  const payload = component(app(), 'Rb').getPayloadToSave();
  assert.ok(payload.schedules[0].lessons.every(lesson => !('status' in lesson)));
  assert.equal(payload.schedules[0].lessons[0].date, original.lessons[0].date);
});

test('overview edits save lesson content without a status argument and sync the new content', () => {
  const h = harness({
    beavers_gist_id: 'test-gist', beavers_github_token: 'test-token', beavers_auto_sync: 'true',
    beavers_schedules: JSON.stringify([{ id: 'one', lessons: [{ id: 'lesson', date: '2026-12-01', status: 'scheduled', topic: '词汇' }] }])
  });
  const app = () => h.render('app', h.App);
  component(app(), 'kb').onSuccess();
  component(app(), 'Tb').onUpdateLesson('one', 'lesson', '考试备注', '复习考试', 'U3考试');
  const saved = component(app(), 'Tb').schedules[0].lessons[0];
  assert.equal(saved.topic, '复习考试');
  assert.equal(saved.note, '考试备注');
  assert.equal(saved.lessonCode, 'U3考试');
  assert.equal('status' in saved, false);
  assert.equal(h.syncs[0][2].schedules[0].lessons[0].topic, '复习考试');
});
