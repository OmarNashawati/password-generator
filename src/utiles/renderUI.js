export const renderUI = () => {
  document.querySelector("#app").innerHTML = `
  <div class="card">
      <div class="card-head">
        <h1>Password Generator</h1>
        <div class="head-line"></div>
      </div>

      <div class="password-io">
        <input type="text" id="password-input"/>
        <button class="copy-btn" id="copy-btn">
          <img src="./src/assets/copy-icon.svg" />
        </button>
      </div>

      <div class="password-options">
        <div class="row">
          Password Length
          <div class="range-container">
            <input
              class="slider"
              type="range"
              min="4"
              max="20"
            />
            <p class="slider-value-text"></p>
          </div>
        </div>

        <div class="checkbox">
          <input id="hasUpper" type="checkbox" />
          <label class="lbl" for="hasUpper">Include Uppercase</label>
          <label class="cbx" for="hasUpper"></label>
        </div>

        <div class="checkbox">
          <input id="hasLower" type="checkbox" />
          <label class="lbl" for="hasLower">Include Lowercase</label>
          <label class="cbx" for="hasLower"></label>
        </div>

        <div class="checkbox">
          <input id="hasNumber" type="checkbox" />
          <label class="lbl" for="hasNumber">Include Numbers</label>
          <label class="cbx" for="hasNumber"></label>
        </div>

        <div class="checkbox">
          <input id="hasSymbol" type="checkbox" />
          <label class="lbl" for="hasSymbol">Include Symbols</label>
          <label class="cbx" for="hasSymbol"></label>
        </div>
      </div>

      <button class="generate-btn" id="generate-btn">
        <img src="./src/assets/key-icon.svg" />
        Generate Password
      </button>

      <div class="password-strength-container">
        <div class="password-strength-text-container">
          <p>Password Strength:</p>
          <p class="password-strength-text"></p>
        </div>
        <progress
          class="password-strength-line"
          max="100"
          min="0"
        ></progress>
      </div>
    </div>
  `;
};
