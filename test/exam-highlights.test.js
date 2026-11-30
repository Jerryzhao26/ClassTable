import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const bundle = readFileSync(new URL('../assets/index-C_N6_LWa.js', import.meta.url), 'utf8');
const helpers = bundle.slice(bundle.indexOf('function isExamLesson('), bundle.indexOf('function Hb(){'));
const context = {};
vm.runInNewContext(helpers, context);

test('matches 考试 anywhere in lesson code, topic or note without changing the record', () => {
  for (const field of ['lessonCode', 'topic', 'note']) {
    for (const text of ['考试', '复习考试', 'Unit 3 复习考试（笔试）']) {
      const lesson = { [field]: text, status: 'completed' };
      const before = JSON.stringify(lesson);
      assert.equal(context.isExamLesson(lesson), true);
      assert.equal(context.examLessonStyle(lesson).backgroundColor, '#ffe4e6');
      assert.equal(JSON.stringify(lesson), before);
    }
  }
  for (const lesson of [null, {}, { topic: '复习课' }, { topic: '常规授课', note: null }]) {
    assert.equal(context.examLessonStyle(lesson), undefined);
  }
});

test('overview, calendar, class detail and print apply pink to the entire lesson block or row', () => {
  const date = new Date();
  const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-01`;
  const makeLesson = (id, topic, status, day) => ({
    id, topic, status, lessonCode: 'U1L1', date: dateStr.slice(0, 8) + day,
    dayOfWeekStr: '周一', timeSlot: '09:00-11:00', teacher: 'Soup', classroom: '101', lessonIndex: 1
  });
  const schedule = { id: 'class', className: 'E2-Soup', textbook: 'BE2', frequency: '1x_week', totalLessons: 3,
    slots: [{ dayOfWeek: 1, startTime: '09:00', endTime: '11:00' }], teacher: 'Soup',
    startDate: dateStr, endDate: dateStr.slice(0, 8) + '03',
    lessons: [makeLesson('exam', '复习考试', 'scheduled', '01'), makeLesson('normal', '常规授课', 'scheduled', '02'), makeLesson('done', '期中考试', 'completed', '03')]
  };
  for (const [name, end] of [['Tb', 'Cb'], ['Eb', 'Ab'], ['Db', 'Ub'], ['Ob', 'kb']]) {
    const source = bundle.slice(bundle.indexOf(name + '=({') + name.length + 1, bundle.indexOf('},' + end + '=({') + 1);
    const node = (type, props) => ({ type, props });
    const globals = { ...context,
      _: { useState: value => [typeof value === 'function' ? value() : value, () => {}], useMemo: fn => fn(), useEffect() {}, useRef: value => ({ current: value }) },
      s: { jsx: node, jsxs: node },
      Sa: () => dateStr,
      al: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
      window: { ClassTableTextbook: { current: () => ({ textbook: 'BE2' }) } }
    };
    for (const match of source.matchAll(/s\.jsxs?\((\w+),/g)) globals[match[1]] = match[1];
    const Component = vm.runInNewContext('(' + source + ')', globals);
    const tree = Component({ schedule, schedules: [schedule], templates: [], teachers: [{ id: 'teacher', name: 'Soup' }], holidays: [] });
    const highlighted = [];
    const visit = item => {
      if (!item || typeof item !== 'object') return;
      if (typeof item.props?.children === 'string') assert.doesNotMatch(item.props.children, /待上课|已上课|课次状态|^状态$/);
      if (item.props?.style?.backgroundColor === '#ffe4e6') highlighted.push(item);
      [item.props?.children].flat(Infinity).forEach(visit);
    };
    visit(tree);
    assert.equal(highlighted.length, 2, name + ' highlights both planned and completed exams only');
    assert.ok(highlighted.every(item => item.type === (name === 'Eb' || name === 'Ob' ? 'tr' : 'div')), name);
  }
});
