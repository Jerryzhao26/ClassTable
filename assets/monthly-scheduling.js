(function (root) {
  function monthBounds(month) {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error('请选择有效月份');
    const [year, number] = month.split('-').map(Number);
    return { start: month + '-01', end: month + '-' + new Date(year, number, 0).getDate() };
  }

  function summarize(schedule, lessons, renumber = true) {
    const ordered = [...lessons].sort((a, b) => a.date.localeCompare(b.date) || (a.timeSlot || '').localeCompare(b.timeSlot || ''));
    return {
      ...schedule,
      lessons: renumber ? ordered.map((lesson, index) => ({ ...lesson, lessonIndex: index + 1 })) : ordered,
      totalLessons: ordered.length,
      startDate: ordered[0]?.date || schedule.startDate,
      endDate: ordered.at(-1)?.date || schedule.startDate,
      updatedAt: new Date().toISOString()
    };
  }

  function removeLessons(schedule, ids, renumber = true) {
    const selected = new Set(ids);
    if (!selected.size || [...selected].some(id => !schedule.lessons.some(lesson => lesson.id === id))) {
      throw new Error('所选课次已变化，请重新选择');
    }
    return summarize(schedule, schedule.lessons.filter(lesson => !selected.has(lesson.id)), renumber);
  }

  function replaceMonth(schedule, month, generated, replaceCompleted = false) {
    const bounds = monthBounds(month);
    if (!generated.length) throw new Error('本月没有可生成的课次，请调整日期或上课时段');
    const inMonth = lesson => lesson.date >= bounds.start && lesson.date <= bounds.end;
    if (generated.some(lesson => !inMonth(lesson) || lesson.status !== 'scheduled')) {
      throw new Error('重排课次必须全部位于所选月份');
    }
    const kept = schedule.lessons.filter(lesson => !inMonth(lesson) || (!replaceCompleted && lesson.status === 'completed'));
    const keys = new Set(kept.map(lesson => lesson.date + '|' + lesson.timeSlot));
    const token = Date.now().toString(36) + Math.random().toString(36).slice(2);
    const added = generated.map((lesson, index) => {
      const key = lesson.date + '|' + lesson.timeSlot;
      if (keys.has(key)) throw new Error('新课次与保留的已上课记录重复，请调整日期或时段');
      keys.add(key);
      return { ...lesson, id: schedule.id + '_monthly_' + token + '_' + index };
    });
    return summarize(schedule, [...kept, ...added]);
  }

  function createModal(React, jsx, generate, weekdays, formatDate, sequence) {
    const { jsx: el, jsxs: els } = jsx;
    return function MonthlyReplanModal({ schedule, templates, holidays, initialMonth, onApply, onClose }) {
      const [month, setMonth] = React.useState(initialMonth);
      const monthLessons = schedule.lessons.filter(lesson => lesson.date.startsWith(month)).sort((a, b) => a.date.localeCompare(b.date));
      const firstPending = monthLessons.find(lesson => lesson.status !== 'completed') || monthLessons[0];
      const pickTemplate = lesson => templates.find(template => template.textbook === (lesson?.textbook || schedule.textbook)) || templates.find(template => template.id === schedule.templateId) || templates[0];
      const flatten = template => {
        if (!template) return [];
        if (template.units?.length) return template.units.flatMap(unit => unit.lessons.map(lesson => ({ ...lesson, unit: unit.unitNumber })));
        if (template.customLessonSequence?.length) return template.customLessonSequence;
        return sequence(template, template.defaultTotalLessons || 100, 1, 1, template);
      };
      const initialTemplate = pickTemplate(firstPending);
      const [templateId, setTemplateId] = React.useState(initialTemplate?.id || '');
      const [courseStart, setCourseStart] = React.useState(() => Math.max(0, flatten(initialTemplate).findIndex(lesson => lesson.code === firstPending?.lessonCode)));
      const [start, setStart] = React.useState(firstPending?.date || month + '-01');
      const [slots, setSlots] = React.useState(() => (schedule.slots?.length ? schedule.slots : [{ dayOfWeek: 6, startTime: '09:00', endTime: '11:00' }]).map(slot => ({ ...slot })));
      const [skipHolidays, setSkipHolidays] = React.useState(true);
      const [replaceCompleted, setReplaceCompleted] = React.useState(false);
      const [applyError, setApplyError] = React.useState('');
      const template = templates.find(item => item.id === templateId);
      const courses = flatten(template);
      const completed = monthLessons.filter(lesson => lesson.status === 'completed');
      const removed = monthLessons.filter(lesson => replaceCompleted || lesson.status !== 'completed');
      let generated = [], error = '';
      try {
        const bounds = monthBounds(month);
        if (!template || !courses[courseStart]) throw new Error('请选择课程模板和起始课次');
        if (!start || start < bounds.start || start > bounds.end) throw new Error('开始日期必须位于所选月份');
        if (!slots.length) throw new Error('请至少选择一个上课日');
        if (slots.some(slot => !slot.startTime || !slot.endTime || slot.startTime >= slot.endTime)) throw new Error('结束时间必须晚于开始时间');
        const protectedDates = replaceCompleted ? [] : completed.map(lesson => ({ startDate: lesson.date, endDate: lesson.date, name: '保留已上课记录' }));
        const exclusions = skipHolidays ? holidays.map(holiday => ({ ...holiday, startDate: holiday.startDate || holiday.date, endDate: holiday.endDate || holiday.date })) : [];
        generated = generate({
          level: template, template, teacher: schedule.teacher, classroom: schedule.classroom,
          slots, startDateStr: start, endDateStr: bounds.end, scheduleMode: 'date_range', totalLessons: 300,
          startUnit: courses[courseStart].unit, startLessonInUnit: courses[courseStart].lessonInUnit,
          holidays: [...exclusions, ...protectedDates], skipHolidays: true
        }).map((lesson, index) => ({ ...lesson, textbook: template.textbook || template.name,
          unit: courses[courseStart + index]?.unit, lessonInUnit: courses[courseStart + index]?.lessonInUnit,
          lessonCode: courses[courseStart + index]?.code, topic: courses[courseStart + index]?.topic || lesson.topic }));
        if (!generated.length) throw new Error('没有可生成的课次，请调整日期、上课日或节假日设置');
        if (generated.length > courses.length - courseStart) throw new Error('模板剩余课次不足以覆盖本月，请调整起始课次或开始日期');
      } catch (err) { error = err.message; }

      const changeMonth = value => {
        setMonth(value); setApplyError('');
        const lessons = schedule.lessons.filter(lesson => lesson.date.startsWith(value)).sort((a, b) => a.date.localeCompare(b.date));
        const first = lessons.find(lesson => lesson.status !== 'completed') || lessons[0];
        const selected = pickTemplate(first);
        setTemplateId(selected?.id || '');
        setCourseStart(Math.max(0, flatten(selected).findIndex(lesson => lesson.code === first?.lessonCode)));
        setStart(first?.date || value + '-01');
      };
      const inputClass = 'w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white';
      const buttonClass = 'px-3 py-2 rounded-lg border border-slate-200 text-sm font-bold';
      const field = (label, control) => els('label', { className: 'block space-y-1 text-xs font-bold text-slate-700', children: [el('span', { children: label }), control] });
      return el('div', { className: 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60', children:
        els('div', { role: 'dialog', 'aria-modal': true, 'aria-label': '按月份重新排课', className: 'bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 space-y-4', children: [
          els('div', { className: 'flex items-center justify-between gap-3', children: [
            el('h3', { className: 'font-extrabold text-lg', children: '按月份重新排课 · ' + schedule.className }),
            el('button', { type: 'button', className: buttonClass, onClick: onClose, children: '取消' })
          ] }),
          el('p', { className: 'text-sm text-slate-600', children: '替换所选月份的原排课。其他月份的日期和教学内容保留，课程序号按日期重新排序。可在班级详情页撤回本次操作。' }),
          els('div', { className: 'grid grid-cols-1 sm:grid-cols-2 gap-3', children: [
            field('重排月份', el('input', { type: 'month', value: month, className: inputClass, onChange: event => changeMonth(event.target.value) })),
            field('本月开始日期', el('input', { type: 'date', value: start, min: month + '-01', max: /^\d{4}-(0[1-9]|1[0-2])$/.test(month) ? monthBounds(month).end : '', className: inputClass, onChange: event => setStart(event.target.value) })),
            field('教材 / 课程模板', els('select', { value: templateId, className: inputClass, onChange: event => { setTemplateId(event.target.value); setCourseStart(0); }, children: templates.map(item => el('option', { value: item.id, children: item.name }, item.id)) })),
            field('本月第一节新课的教学内容', els('select', { value: courseStart, className: inputClass, onChange: event => setCourseStart(Number(event.target.value)), children: courses.map((item, index) => el('option', { value: index, children: item.code + ' · ' + (item.topic || '') }, index)) }))
          ] }),
          el('p', { className: 'text-xs text-slate-500', children: '以下上课日和时段仅用于本次月度重排。' }),
          els('div', { className: 'space-y-2', children: Array.from({ length: 7 }, (_, day) => {
            const slot = slots.find(item => item.dayOfWeek === day);
            const updateTime = (key, value) => setSlots(previous => previous.map(item => item.dayOfWeek === day ? { ...item, [key]: value } : item));
            return els('div', { className: 'flex items-center gap-3 text-sm', children: [
              els('label', { className: 'flex items-center gap-2 w-20', children: [el('input', { type: 'checkbox', checked: !!slot, onChange: event => setSlots(previous => event.target.checked ? [...previous, { dayOfWeek: day, startTime: '09:00', endTime: '11:00' }] : previous.filter(item => item.dayOfWeek !== day)) }), weekdays[day]] }),
              slot && el('input', { type: 'time', 'aria-label': weekdays[day] + '开始时间', value: slot.startTime, className: buttonClass, onChange: event => updateTime('startTime', event.target.value) }),
              slot && el('span', { children: '至' }),
              slot && el('input', { type: 'time', 'aria-label': weekdays[day] + '结束时间', value: slot.endTime, className: buttonClass, onChange: event => updateTime('endTime', event.target.value) })
            ] }, day);
          }) }),
          els('label', { className: 'flex items-center gap-2 text-sm', children: [el('input', { type: 'checkbox', checked: skipHolidays, onChange: event => setSkipHolidays(event.target.checked) }), '跳过节假日和校休日'] }),
          els('label', { className: 'flex items-center gap-2 text-sm text-rose-700', children: [el('input', { type: 'checkbox', checked: replaceCompleted, onChange: event => setReplaceCompleted(event.target.checked) }), '同时替换标记为“已上课”的记录（本月 ' + completed.length + ' 节；默认保留）'] }),
          el('p', { className: 'p-3 rounded-lg bg-indigo-50 text-sm font-bold', children: '将替换 ' + removed.length + ' 节原课次，新增 ' + generated.length + ' 节；保留 ' + (replaceCompleted ? 0 : completed.length) + ' 节已上课记录。' }),
          !error && el('div', { className: 'max-h-48 overflow-y-auto border border-slate-200 rounded-lg', children: els('table', { className: 'w-full text-xs text-left', children: [
            el('thead', { children: els('tr', { children: ['日期', '时间', '课次', '教学内容'].map(title => el('th', { className: 'p-2', children: title }, title)) }) }),
            el('tbody', { children: generated.map(lesson => els('tr', { children: [lesson.date, lesson.timeSlot, lesson.lessonCode, lesson.topic].map((value, index) => el('td', { className: 'p-2 border-t border-slate-100', children: value }, index)) }, lesson.id)) })
          ] }) }),
          (error || applyError) && el('p', { role: 'alert', className: 'text-sm text-rose-700', children: error || applyError }),
          els('div', { className: 'flex justify-end gap-3', children: [
            el('button', { type: 'button', onClick: onClose, className: buttonClass, children: '取消' }),
            el('button', { type: 'button', disabled: !!error, className: 'px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg disabled:opacity-50', children: '确认替换 ' + month + ' 的排课', onClick: () => {
              try {
                const updated = replaceMonth(schedule, month, generated, replaceCompleted);
                onApply(updated);
              } catch (err) { setApplyError(err.message); }
            } })
          ] })
        ] }) });
    };
  }

  root.ClassTableMonthly = { monthBounds, removeLessons, replaceMonth, createModal };
})(globalThis);
