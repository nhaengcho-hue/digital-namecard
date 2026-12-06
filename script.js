// 다크/라이트 모드 토글
document.getElementById('themeToggle').addEventListener('click', function () {
  var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
});

// 연락처(vCard) 저장
document.getElementById('saveContact').addEventListener('click', function () {
  var vcard = [
    'BEGIN:VCARD', 'VERSION:3.0',
    'FN:김민수', 'N:김;민수;;;',
    'ORG:스타트업 허브', 'TITLE:마케팅 매니저',
    'TEL;TYPE=CELL:010-1234-5678',
    'EMAIL:minsu@example.com',
    'URL:https://minsu.dev',
    'ADR;TYPE=WORK:;;서울;;;;대한민국',
    'END:VCARD'
  ].join('\r\n');
  var a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([vcard], { type: 'text/vcard;charset=utf-8' }));
  a.download = '김민수.vcf';
  a.click();
  URL.revokeObjectURL(a.href);
});
