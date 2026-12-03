const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('terms page is served and linked from login, home and the location consent', () => {
    assert.match(read('server.js'), /\['\/terms', 'terms\.html', null\]/);
    const terms = read('views/terms.html');
    for (const section of ['서비스 내용', '위치기반서비스', '권리와 행사 방법', '운영자와 연락처', '약관 변경']) {
        assert.ok(terms.includes(section), section);
    }
    assert.match(terms, /id="location"/);
    assert.match(terms, /운영자: 박민찬/);
    assert.match(terms, /href="mailto:[^"]+@[^"]+"/);
    for (const file of ['views/login.html', 'views/index.html', 'views/visit.html']) assert.match(read(file), /href="\/terms/, file);
    assert.match(read('views/visit.html'), /id="visit-consent-box"[\s\S]*href="\/terms#location">위치기반서비스 이용약관<\/a>에 동의해요/);
    assert.match(read('public/js/visit.js'), /location-consent-v2/, 'old consent must not carry over to the terms agreement');
});
