<div class="fp-workspace">
  <header class="fp-heading"><div><span class="fp-eyebrow">INVENTORY PLANNING</span><h2>What will your customers need?</h2><p>Choose a period. Use your sales history to plan the stock ahead.</p></div><span class="fp-heading-icon" aria-hidden="true"><i class="ri-calendar-check-line"></i></span></header>
  <div class="fp-layout">
    <aside class="fp-panel fp-setup">
      <form id="fp-form">
        <div class="fp-panel-title"><span class="fp-step">1</span><h3>Build your forecast</h3></div>
        <fieldset class="fp-fieldset"><legend>How far ahead are you planning?</legend>
          <div class="fp-mode-picker"><label><input type="radio" name="fp-mode" value="days" checked><span><i class="ri-sun-line"></i> Days<small>Use recent sales</small></span></label><label><input type="radio" name="fp-mode" value="months"><span><i class="ri-calendar-2-line"></i> Months<small>Use last year's sales</small></span></label></div>
        </fieldset>
        <label class="fp-label" for="fp-count" id="fp-count-label">Number of days</label>
        <div class="fp-duration"><input id="fp-count" type="number" min="1" max="365" step="1" value="30" required aria-describedby="fp-count-help"><span id="fp-count-unit">days ahead</span></div>
        <small id="fp-count-help" class="fp-muted">Choose 1–365 days. Your forecast starts tomorrow.</small>
        <div id="fp-presets" class="fp-presets" aria-label="Suggested forecast periods"><button type="button" data-period="7">7 days</button><button type="button" data-period="30">30 days</button><button type="button" data-period="60">60 days</button></div>
        <div class="fp-method"><i class="ri-history-line" aria-hidden="true"></i><p id="fp-method">We use the last 30 complete days of sales to estimate daily demand, then multiply by your chosen number of days.</p></div>
        <label class="fp-label" for="fp-scope">Which products?</label><select id="fp-scope"><option value="all">All medicines and supplies</option><option value="selected">Choose specific products</option></select>
        <div id="fp-product-picker" hidden><label class="fp-label" for="fp-product-search">Find products to include</label><input id="fp-product-search" type="search" placeholder="Search name or category"><div class="fp-selection-tools"><button type="button" id="fp-select-all">Select all</button><button type="button" id="fp-select-none">Clear selection</button></div><div id="fp-product-list" class="fp-product-list"></div><small id="fp-selection-count" class="fp-muted"></small></div>
        <button type="submit" id="fp-generate" class="fp-primary"><i class="ri-sparkling-line" aria-hidden="true"></i> Generate forecast</button>
        <p id="fp-error" class="fp-error" role="alert" hidden></p>
        <p id="fp-draft" class="fp-draft" hidden>Settings changed. Generate a new forecast to update your results.</p>
      </form>
    </aside>
    <div class="fp-output" id="fp-output" aria-busy="false">
      <div id="fp-empty" class="fp-panel fp-empty"><span class="fp-empty-icon"><i class="ri-line-chart-line" aria-hidden="true"></i></span><h3>Your next stock decision starts here</h3><p>Set your planning period and select <strong>Generate forecast</strong>. You’ll see expected demand, stock shortages, and how each estimate was calculated.</p><div class="fp-example"><strong>For example</strong><span>90 tablets sold in 30 days = 3 per day.<br>A 14-day forecast estimates 42 tablets.</span></div></div>
      <section id="fp-results" hidden aria-label="Forecast results">
        <div class="fp-results-heading"><div><span class="fp-eyebrow">YOUR FORECAST</span><h3 id="fp-period"></h3><p id="fp-source" class="fp-muted"></p></div><span id="fp-generated" class="fp-generated"></span></div>
        <div id="fp-summary" class="fp-summary" aria-live="polite"></div>
        <div class="fp-panel fp-chart-panel" id="fp-chart-panel">
          <div class="fp-chart-toolbar">
            <div>
              <h3 id="fp-chart-title"><i class="ri-bar-chart-grouped-line" aria-hidden="true"></i> Demand vs. Inventory Analytics</h3>
              <p class="fp-muted" id="fp-chart-subtitle">Visual comparison of customer demand, on-hand stock, and recommended reorders.</p>
            </div>
            <div class="fp-chart-tabs" role="tablist" aria-label="Forecast chart views">
              <button type="button" class="fp-chart-tab active" id="fp-chart-tab-demand" data-chart-view="demand">Top In-Demand</button>
              <button type="button" class="fp-chart-tab" id="fp-chart-tab-shortage" data-chart-view="shortage">Stock Shortages</button>
              <button type="button" class="fp-chart-tab" id="fp-chart-tab-timeline" data-chart-view="timeline">Trend / Timeline</button>
              <button type="button" class="fp-chart-tab" id="fp-chart-names-toggle" title="Toggle full product names on chart axis"><i class="ri-font-size-2" aria-hidden="true"></i> Full Names</button>
            </div>
          </div>
          <div class="fp-chart-inspector" id="fp-chart-inspector" hidden>
            <div class="fp-inspector-content">
              <span class="fp-inspector-tag"><i class="ri-focus-3-line" aria-hidden="true"></i> Selected Product</span>
              <strong id="fp-inspector-name" class="fp-inspector-name"></strong>
              <span class="fp-inspector-meta" id="fp-inspector-meta"></span>
            </div>
            <button type="button" class="fp-inspector-action" id="fp-inspector-action">View details &darr;</button>
          </div>
          <div class="fp-chart-container" style="height: 300px; position: relative;">
            <canvas id="fp-forecast-chart"></canvas>
          </div>
          <div class="fp-chart-legend" id="fp-chart-legend"></div>
        </div>
        <div class="fp-panel fp-result-panel"><div class="fp-result-toolbar"><div><h3>Product outlook</h3><p class="fp-muted">Expected demand and stock needs for your chosen period.</p></div><div class="fp-result-filters"><label class="fp-sr-only" for="fp-result-search">Search results</label><input id="fp-result-search" type="search" placeholder="Search products"><label class="fp-sr-only" for="fp-risk-filter">Filter stock status</label><select id="fp-risk-filter"><option value="all">All products</option><option value="shortage">Stock shortage</option><option value="buffer">Buffer needed</option><option value="covered">Stock covered</option><option value="unknown">Insufficient history</option></select></div></div><p id="fp-result-count" class="fp-muted fp-result-count" aria-live="polite"></p><div id="fp-product-results"></div></div>
        <details class="fp-panel fp-notes"><summary>How to read your results</summary><p><strong>Expected demand</strong> estimates units customers may buy. <strong>Stock shortage</strong> means current stock is below that estimate. <strong>Suggested restock</strong> adds a safety buffer and subtracts current stock.</p><p>The buffer is the higher of 20% of expected demand or the product’s reorder point. Products without enough history have no automatic recommendation. Monthly forecasts show the matching historical months and the busiest month last year.</p><p>Forecasts are estimates. Recorded sales can understate demand during stockouts. Check expiry dates, incoming orders, and supplier delivery times before buying. Quantities use each product’s own unit; they are not added across different products.</p></details>
      </section>
    </div>
  </div>
</div>