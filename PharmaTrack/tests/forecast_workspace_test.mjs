import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const controllerSource = await fs.readFile(new URL('js/modules/forecast.controller.js', root), 'utf8');
const apiSource = await fs.readFile(new URL('js/services/api.service.js', root), 'utf8');
const html = await fs.readFile(new URL('index.html', root), 'utf8');
const workspace = await fs.readFile(new URL('Modules/Forecast/components/forecast_workspace.php', root), 'utf8');
assert.ok(html.includes(workspace.trim()), 'Both forecast entry points must share the same workspace markup');
for (const match of controllerSource.matchAll(/this\.el\('([^']+)'\)/g)) {
  if (match[1].startsWith('fp-order-')) continue;
  assert.ok(workspace.includes('id="' + match[1] + '"'), 'Missing workspace element: ' + match[1]);
}
let mode = 'days';
const elements = {};
function element(id) {
  return elements[id] ??= { value: id === 'fp-count' ? '30' : id === 'fp-scope' || id === 'fp-risk-filter' ? 'all' : '',
    textContent:'', innerHTML:'', hidden:false, disabled:false, handlers:{},
    addEventListener(type, handler) { this.handlers[type] = handler; },
    setAttribute(name, value) { this[name] = value; }
  };
}
const sandbox = { console, URLSearchParams, window:{}, document:{ getElementById:element,
  querySelector() { return { value:mode }; } }, Swal:{ fire:async()=>({isConfirmed:false}) } };
vm.createContext(sandbox);
vm.runInContext(apiSource + '\nwindow.TestApi = ApiService;', sandbox);
vm.runInContext(controllerSource, sandbox);
const api = new sandbox.window.TestApi();
const fixtures = [
  { product_id:1,name:'Product <one>',category:'Tablets',uom:'tablets',cost_price:5,current_stock:10,projected_demand:42,
    safety_stock:9,suggested_reorder_qty:41,forecast_available:true,days_remaining:3,data_quality:'History available',
    historical_basis:'90 sold / 30 x 14',risk_label:'Stock is below expected demand.',monthly_breakdown:[] },
  { product_id:2,name:'New product',category:'Supplies',uom:'pieces',cost_price:2,current_stock:20,projected_demand:0,
    safety_stock:0,suggested_reorder_qty:0,forecast_available:false,days_remaining:null,data_quality:'Insufficient data',
    historical_basis:'No usable history',risk_label:'Review stock manually.',monthly_breakdown:[] }
];
let calls = [];
api.get = async (endpoint, params) => {
  calls.push({endpoint,params});
  return {success:true,period_label:params.mode === 'days' ? 'Next 14 days' : 'Next 3 months', last_year:2025,
    forecast:fixtures.map(f => ({...f,monthly_breakdown:params.mode === 'months' ? [
      {month:'Dec 2026',history_month:'December 2025',historical_sales:20,quantity:20,basis:'Same month last year'},
      {month:'Jan 2027',history_month:'January 2025',historical_sales:null,quantity:31,basis:'Recent sales estimate (no seasonal history)'}] : []}))};
};
sandbox.window.mockApi = api;
const controller = new sandbox.window.ForecastController();
await controller.init();
await controller.render();
assert.equal(calls.length, 0, 'Navigation must not generate an unsolicited forecast');
element('fp-count').value = '14';
await controller.generate();
assert.equal(calls[0].params.mode, 'days');
assert.equal(calls[0].params.count, 14);
assert.equal(element('fp-results').hidden, false);
assert.match(element('fp-product-results').innerHTML, /42/);
assert.match(element('fp-product-results').innerHTML, /Product &lt;one&gt;/);
assert.match(element('fp-product-results').innerHTML, /Insufficient history/);
assert.equal(element('fp-output')['aria-busy'], 'false');
assert.equal(element('fp-generate').disabled, false);
element('fp-risk-filter').value = 'unknown';
controller.renderResults();
assert.match(element('fp-result-count').textContent, /Showing 1 of 2/);
assert.doesNotMatch(element('fp-product-results').innerHTML, /data-order-id/);
mode = 'months';
controller.updateMode();
assert.equal(element('fp-count').max, 12);
assert.equal(element('fp-count').value, 3);
controller.markDraft();
assert.equal(element('fp-draft').hidden, false);
await controller.generate();
assert.match(element('fp-product-results').innerHTML, /Dec 2026/);
assert.match(element('fp-product-results').innerHTML, /No records/);
assert.equal(controller.generated.mode, 'months');
element('fp-count').value = 13;
const beforeInvalid = calls.length;
await controller.generate();
assert.equal(calls.length, beforeInvalid, 'Invalid count must not call API');
element('fp-count').value = 3;
element('fp-scope').value = 'selected';
await controller.generate();
assert.equal(calls.length, beforeInvalid, 'Empty product selection must not call API');
controller.selectedIds.add(1);
await controller.generate();
assert.equal(calls.at(-1).params.product_ids, '1');
const previous = controller.currentForecasts;
api.get = async () => { throw Error('Database offline'); };
await controller.generate();
assert.equal(controller.currentForecasts, previous, 'Keep previous results after a request fails');
assert.match(element('fp-error').textContent, /previous results/);
assert.equal(element('fp-generate').disabled, false);
assert.equal(element('fp-output')['aria-busy'], 'false');
console.log('Forecast workspace: generation, period modes, selection, filters, escaping, validation, and failure recovery passed.');
