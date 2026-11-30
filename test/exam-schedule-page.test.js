import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const bundle = readFileSync(new URL('../assets/index-C_N6_LWa.js', import.meta.url), 'utf8');
const source = bundle.slice(bundle.indexOf('function isExamLesson('), bundle.indexOf('function Hb(){'));
const state = [];
let cursor = 0;
const node = (type, props) => ({ type, props });
const context = {
  _: { useState(initial) {
    const index = cursor++;
    if (!(index in state)) state[index] = typeof initial === 'function' ? initial() : initial;
    return [state[index], value => { state[index] = value; }];
  } },
  s: { jsx: node, jsxs: node }
};
vm.runInNewContext(bundle.slice(bundle.indexOf('function Sa('), bundle.indexOf('function hf(')) + source, context);
const plain = value => JSON.parse(JSON.stringify(value));
const schedules = [{ id: 'one', className: 'BE2班', teacher: 'Soup', textbook: 'BE2', lessons: [
  { id: 'first', date: '2026-12-01', timeSlot: '09:00-10:00', topic: '复习考试', status: 'scheduled' },
  { id: 'last', date: '2026-12-31', timeSlot: '10:00-11:00', topic: '单元考试', status: 'completed' },
  { id: 'normal', date: '2026-12-15', topic: '复习课' },
  { id: 'outside', date: '2027-01-01', topic: '考试' }
] }, { id: 'two', className: 'BE1班', teacher: 'Ann', lessons: [
  { id: 'earlier', date: '2026-12-01', timeSlot: '08:00-09:00', note: '期末考试', status: 'cancelled' },
  { id: 'override', date: '2026-12-02', teacher: 'Soup', lessonCode: 'U3考试' }
] }];

test('exam date range includes both endpoints, sorts dates/times and respects the lesson teacher', () => {
  const rows = context.examScheduleRows(schedules, '2026-12-01', '2026-12-31');
  assert.deepEqual(plain(rows.map(row => row.lesson.id)), ['earlier', 'first', 'override', 'last']);
  assert.deepEqual(plain(context.examScheduleRows(schedules, '2026-12-01', '2026-12-31', 'Soup').map(row => row.lesson.id)), ['first', 'override', 'last']);
  assert.equal(context.examScheduleRows(schedules, '2026-12-31', '2026-12-01').length, 0);
  assert.deepEqual(plain(context.examMonthRange(new Date(2028, 1, 10))), { start: '2028-02-01', end: '2028-02-29' });
});

function findAll(tree, predicate) {
  if (!tree || typeof tree !== 'object') return [];
  return [...(predicate(tree) ? [tree] : []), ...[tree.props?.children].flat(Infinity).flatMap(child => findAll(child, predicate))];
}

test('page starts at this month, changes date range, filters teachers and displays invalid/empty states', () => {
  const render = () => { cursor = 0; return context.ExamSchedulePage({ schedules }); };
  const highlightedRows = tree => findAll(tree, item => item.type === 'tr' && item.props.style?.backgroundColor === '#ffe4e6');
  let tree = render();
  let inputs = findAll(tree, item => item.type === 'input');
  assert.equal(inputs[0].props.value, context.examMonthRange().start);
  assert.equal(inputs[1].props.value, context.examMonthRange().end);
  inputs[0].props.onChange({ target: { value: '2026-12-01' } });
  inputs[1].props.onChange({ target: { value: '2026-12-31' } });
  tree = render();
  assert.equal(highlightedRows(tree).length, 4);
  findAll(tree, item => item.type === 'select')[0].props.onChange({ target: { value: 'Ann' } });
  assert.equal(highlightedRows(render()).length, 1);
  inputs = findAll(tree, item => item.type === 'input');
  inputs[0].props.onChange({ target: { value: '2027-02-01' } });
  tree = render();
  assert.equal(findAll(tree, item => item.props.role === 'alert').length, 1);
  inputs[1].props.onChange({ target: { value: '2027-02-28' } });
  assert.equal(highlightedRows(render()).length, 0);
  findAll(tree, item => item.type === 'button' && item.props.children === '本月')[0].props.onClick();
  inputs = findAll(render(), item => item.type === 'input');
  assert.equal(inputs[0].props.value, context.examMonthRange().start);
  assert.equal(inputs[1].props.value, context.examMonthRange().end);
});
