const test=require('node:test');const assert=require('node:assert/strict');const {validate}=require('../server');
test('accepts a valid 12-task-management-api record',()=>assert.equal(validate({"title":"Sample","priority":"high","status":"todo"}),null));
test('rejects missing required fields',()=>assert.match(validate({}),/Missing field/));
test('rejects unknown fields',()=>assert.match(validate({unexpected:true}),/Unknown field/));
test('rejects empty strings',()=>assert.match(validate({"title":''},true),/cannot be empty/));
