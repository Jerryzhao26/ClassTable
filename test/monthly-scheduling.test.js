import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const bundle = readFileSync(new URL('../assets/index-C_N6_LWa.js', import.meta.url), 'utf8');
const context = { al: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'] };
vm.runInNewContext(readFileSync(new URL('../assets/monthly-scheduling.js', import.meta.url), 'utf8'), context);
vm.runInNewContext(bundle.slice(bundle.indexOf('function xf('), bundle.indexOf('function Wh(')), context);
const api = context.ClassTableMonthly;
const plain = value => JSON.parse(JSON.stringify(value));
const template = {
  id: 'be2', textbook: 'Big English 2', name: 'BE2', lessonsPerUnit: 8,
  units: [{ unitNumber: 0, lessons: Array.from({ length: 8 }, (_, index) => ({ lessonInUnit: index + 1, code: 'U0L' + (index + 1), topic: 'Topic ' + (index + 1) })) }]
};
const lesson = (id, date, status = 'scheduled', code = 'U0L1') => ({
  id, date, status, lessonCode: code, unit: 0, lessonInUnit: Number(code.at(-1)),
  lessonIndex: 1, topic: 'Topic', timeSlot: '10:00-11:00', textbook: 'Big English 2'
});
const schedule = {
  id: 'class-one', className: 'Test class', teacher: 'Soup', classroom: '101', textbook: 'Big English 2',
  slots: [{ dayOfWeek: 1, startTime: '10:00', endTime: '11:00' }],
  startDate: '2026-10-26', endDate: '2026-12-07', totalLessons: 4,
  lessons: [lesson('oct', '2026-10-26'), lesson('done', '2026-11-02', 'completed'), lesson('wrong', '2026-11-09', 'scheduled', 'U0L2'), lesson('dec', '2026-12-07')]
};

test('month replacement retains completed records and all other months without mutating the input', () => {
  const before = JSON.stringify(schedule);
  const updated = api.replaceMonth(schedule, '2026-11', [lesson('preview', '2026-11-16')]);
  assert.equal(JSON.stringify(schedule), before);
  assert.equal(updated.totalLessons, 4);
  assert.deepEqual(plain(updated.lessons.map(item => item.date)), ['2026-10-26', '2026-11-02', '2026-11-16', '2026-12-07']);
  for (const id of ['oct', 'done', 'dec']) {
    const { lessonIndex: unused, ...original } = schedule.lessons.find(item => item.id === id);
    const { lessonIndex: changed, ...retained } = updated.lessons.find(item => item.id === id);
    assert.deepEqual(plain(retained), original);
  }
  assert.equal(updated.lessons[2].status, 'scheduled');
  assert.notEqual(updated.lessons[2].id, 'preview');
  assert.equal(api.replaceMonth(schedule, '2026-11', [lesson('new', '2026-11-16')], true).lessons.some(item => item.id === 'done'), false);
});

test('rejects invalid months, empty previews, dates outside the month and duplicate protected slots', () => {
  assert.equal(api.monthBounds('2028-02').end, '2028-02-29');
  assert.throws(() => api.monthBounds('2026-13'));
  assert.throws(() => api.replaceMonth(schedule, '2026-11', []));
  assert.throws(() => api.replaceMonth(schedule, '2026-11', [lesson('bad', '2026-12-01')]));
  assert.throws(() => api.replaceMonth(schedule, '2026-11', [lesson('duplicate', '2026-11-02')]));
});

test('batch deletion accepts selected lessons only, updates date bounds and supports empty schedules', () => {
  const updated = api.removeLessons(schedule, ['wrong', 'dec']);
  assert.deepEqual(plain(updated.lessons.map(item => item.id)), ['oct', 'done']);
  assert.equal(updated.endDate, '2026-11-02');
  assert.equal(updated.totalLessons, 2);
  assert.deepEqual(plain(updated.lessons.map(item => item.lessonIndex)), [1, 2]);
  const empty = api.removeLessons(schedule, schedule.lessons.map(item => item.id));
  assert.equal(empty.totalLessons, 0);
  assert.equal(empty.lessons.length, 0);
  assert.throws(() => api.removeLessons(schedule, ['missing']));
});

function renderer() {
  const values = [];
  let cursor;
  const React = {
    useState(initial) {
      const index = cursor++;
      if (!(index in values)) values[index] = typeof initial === 'function' ? initial() : initial;
      return [values[index], next => { values[index] = typeof next === 'function' ? next(values[index]) : next; }];
    },
    useEffect() {}, useMemo: callback => callback(), useRef: value => ({ current: value })
  };
  const node = (type, props) => ({ type, props });
  const jsx = { jsx: node, jsxs: node };
  return { React, jsx, render(Component, props) { cursor = 0; return Component(props); } };
}
function nodes(tree, predicate) {
  if (!tree || typeof tree !== 'object') return [];
  return [...(predicate(tree) ? [tree] : []), ...[tree.props?.children].flat(Infinity).flatMap(child => nodes(child, predicate))];
}
const textOf = tree => !tree || typeof tree !== 'object' ? String(tree ?? '') : [tree.props?.children].flat(Infinity).map(textOf).join('');

test('monthly modal previews before applying, skips holidays, preserves completed dates and supports Unit 0', () => {
  const h = renderer();
  const Modal = api.createModal(h.React, h.jsx, context.hf, context.al, context.Sa, context.xf);
  let applied;
  const props = { schedule, templates: [template], holidays: [{ date: '2026-11-16', name: '休课' }], initialMonth: '2026-11', onApply: result => { applied = result; }, onClose() {} };
  let tree = h.render(Modal, props);
  assert.equal(applied, undefined);
  const confirm = nodes(tree, node => node.type === 'button' && textOf(node).startsWith('确认替换'))[0];
  assert.equal(confirm.props.disabled, false);
  confirm.props.onClick();
  assert.deepEqual(plain(applied.lessons.filter(item => item.id.includes('_monthly_')).map(item => [item.date, item.lessonCode])), [
    ['2026-11-09', 'U0L2'], ['2026-11-23', 'U0L3'], ['2026-11-30', 'U0L4']
  ]);
  assert.ok(applied.lessons.some(item => item.id === 'done'));
  // Moving the start back still skips completed dates without consuming a lesson code.
  nodes(tree, node => node.type === 'input' && node.props.type === 'date')[0].props.onChange({ target: { value: '2026-11-01' } });
  tree = h.render(Modal, props);
  nodes(tree, node => node.type === 'button' && textOf(node).startsWith('确认替换'))[0].props.onClick();
  assert.equal(applied.lessons.find(item => item.id.includes('_monthly_')).lessonCode, 'U0L2');
  nodes(tree, node => node.type === 'input' && node.props.type === 'month')[0].props.onChange({ target: { value: '' } });
  tree = h.render(Modal, props);
  assert.equal(nodes(tree, node => node.type === 'button' && textOf(node).startsWith('确认替换'))[0].props.disabled, true);
});

test('class detail filters a month, selects its lessons, confirms batch deletion and undoes it', () => {
  const h = renderer();
  const source = bundle.slice(bundle.indexOf(',Eb=({') + 4, bundle.indexOf('},Ab=({') + 1);
  const globals = {
    _: h.React, s: h.jsx, al: context.al, Sa: context.Sa,
    window: { ClassTableMonthly: api, ClassTableTextbook: { current: () => ({ textbook: 'Big English 2' }) } },
    setTimeout() {}, alert(message) { throw new Error(message); }
  };
  for (const match of source.matchAll(/s\.jsxs?\((\w+),/g)) globals[match[1]] = match[1];
  vm.runInNewContext(bundle.slice(bundle.indexOf('function isExamLesson('), bundle.indexOf('function Hb(){')), globals);
  const Detail = vm.runInNewContext('(' + source + ')', globals);
  let current = plain(schedule), authorized = true;
  const props = () => ({ schedule: current, templates: [template], holidays: [],
    onUpdateSchedule() {}, onBack() {}, onRequestAuth: callback => callback(),
    onApplySchedule(updated) { if (!authorized) return false; current = updated; return true; }
  });
  let tree = h.render(Detail, props());
  nodes(tree, node => node.type === 'input' && node.props['aria-label'] === '筛选课次月份')[0].props.onChange({ target: { value: '2026-11' } });
  tree = h.render(Detail, props());
  nodes(tree, node => node.type === 'button' && textOf(node) === '全选当前课次')[0].props.onClick();
  tree = h.render(Detail, props());
  nodes(tree, node => node.type === 'button' && textOf(node).startsWith('批量删除已选'))[0].props.onClick();
  tree = h.render(Detail, props());
  authorized = false;
  nodes(tree, node => node.type === 'button' && textOf(node).startsWith('确认批量删除'))[0].props.onClick();
  assert.equal(current.lessons.length, 4);
  authorized = true;
  nodes(tree, node => node.type === 'button' && textOf(node).startsWith('确认批量删除'))[0].props.onClick();
  assert.deepEqual(plain(current.lessons.map(item => item.id)), ['oct', 'dec']);
  tree = h.render(Detail, props());
  nodes(tree, node => node.type === 'button' && node.props.title === '撤回上一次操作，恢复先前的课表数据')[0].props.onClick();
  assert.deepEqual(plain(current), schedule);
  tree = h.render(Detail, props());
  nodes(tree, node => node.type === 'button' && textOf(node) === '按月份重新排课')[0].props.onClick();
  tree = h.render(Detail, props());
  const modalProps = nodes(tree, node => node.type === 'MonthlyReplanModal')[0].props;
  assert.equal(modalProps.initialMonth, '2026-11');
  modalProps.onApply(api.replaceMonth(current, '2026-11', [lesson('new', '2026-11-23')]));
  assert.equal(current.lessons.some(item => item.id === 'wrong'), false);
  tree = h.render(Detail, props());
  nodes(tree, node => node.type === 'button' && node.props.title === '撤回上一次操作，恢复先前的课表数据')[0].props.onClick();
  assert.deepEqual(plain(current), schedule);
});
