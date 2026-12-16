const btn = document.querySelector("#btn");
btn.addEventListener("click", (e) => {
  console.log("Button was clicked");
  console.log(e.target.id);
  document.querySelector("#title").textContent = "You clicked!";
});

let count = 0;
const countText = document.querySelector("#count");

function render() {
  countText.textContent = count;
}

document.querySelector("#plus").addEventListener("click", () => {
  count = count + 1;               
  render();                      
});

document.querySelector("#minus").addEventListener("click", () => {
  if (count > 0) {
    count -= 1;
  }
  render();
});

document.querySelector("#reset").addEventListener("click", () => {
  count = 0;
  render();
});

function sayHi() {
  console.log("Hi!");
}
btn.addEventListener("click", sayHi);

const input = document.querySelector("#nameInput");
const form = document.querySelector("#form");
const message = document.querySelector("#message");
const live = document.querySelector("#live");

input.addEventListener("input", (e) => {
  live.textContent = e.target.value;
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = input.value.trim();

  if (name === "") {
    message.textContent = "Please enter a name";
    message.classList.add("error");
    return;
  }

  message.classList.remove("error");
  message.textContent = `Hello, ${name}!`;
  input.value = "";
  live.textContent = "";
});

/*
-> addEventListener(event, handler) connects user actions to JS functions.
-> e is the event object; e.target is where the event originated.
-> e.currentTarget is the element on which the listener is registered.
-> fn is a function reference; fn() executes immediately.
-> () => fn(value) is useful for passing arguments to event handlers.
-> State stores actual data; render() displays the latest state.
-> Always change state first, then call render().
-> textContent is for element text; value is for form input values.
-> input event is useful for live search, previews and validation.
-> Listen for submit on the form to handle both clicks and Enter.
-> e.preventDefault() stops default form submission, not JS execution.
-> Read input.value inside the event handler to get the latest value.
-> trim() + early return prevents empty or whitespace-only input.
-> Remove previous error messages or classes after successful validation.
-> Changing input.value through JS does not trigger the input event.
-> Frontend validation improves UX; backend validation is still necessary.

REMEMBER:
-> Event -> Handler -> State Change -> Render -> UI.
-> Submit -> Prevent Default -> Read -> Validate -> Process -> Clear.
*/
