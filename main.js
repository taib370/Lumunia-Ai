const label1 = document.getElementById("label1")
const label2 = document.getElementById("label2")
const label3 = document.getElementById("label3")   // "enter a valid email" message
const cadr = document.getElementById("cadr")
const form = document.getElementById("form")
const btn = document.getElementById("btn")
const btn2 = document.getElementById("btn2")   // FIXED: was "btn" before
const icon = document.getElementById("icon")   // the apple icon
const logo = document.querySelector(".logo")

/* new elements for the theme (found by their class) */
const inpt = document.querySelector(".inpt")
const continueBtn = document.querySelector(".continue")
const linkA = document.querySelector("a")
const themeBox = document.querySelector(".theme")
const panel = document.querySelector(".parent")
const num1 = document.querySelector(".item1")
const num2 = document.querySelector(".item2")
const num3 = document.querySelector(".item3")

/*functions*/

function google(){
    label1.style.display = "block";
}

function apple(){
    label2.style.display = "block";
}

function item1(){
    cadr.style.transition = "0.60s"
    cadr.style.backgroundImage = "url(images/svg/lumunia-brand.svg)"
}
function item2(){
    cadr.style.transition = "0.60s"
    cadr.style.backgroundImage = "url(images/svg/Lumunia-2-automate.svg)"
}
function item3(){
    cadr.style.transition = "0.60s"
    cadr.style.backgroundImage = "url(images/svg/Lumunia-3-create.svg)"
}

function dark(){
    /* NOVA DARK COLORS
       page  #0D0B14   form  #161224   boxes  #211A36   lines  #3B2A5E
       purple #A855F7 -> #6D28D9   light purple #C084FC   text #F5F3FF */

    /* page + form */
    document.body.style.backgroundColor = "#0D0B14"
    form.style.backgroundColor = "#161224"
    form.style.color = "#F5F3FF"
    form.style.boxShadow = "0 0 0 1px #2E2350, 0px 10px 40px rgba(124,58,237,0.35)"   // purple glow
    logo.style.filter = "brightness(1.35)"      // makes the logo text pop on dark

    /* google + apple buttons */
    btn.style.backgroundColor = "#211A36"
    btn.style.color = "#F5F3FF"
    btn.style.boxShadow = "0 0 0 1px #3B2A5E"   // thin purple line
    btn2.style.backgroundColor = "#211A36"
    btn2.style.color = "#F5F3FF"
    btn2.style.boxShadow = "0 0 0 1px #3B2A5E"
    icon.style.filter = "invert(1)"             // apple icon is black, so we make it white

    /* "Not available" labels (softer red) */
    label1.style.color = "#F87171"
    label2.style.color = "#F87171"
    label3.style.color = "#F87171"

    /* email input */
    inpt.style.backgroundColor = "#1F1833"
    inpt.style.color = "#F5F3FF"
    inpt.style.boxShadow = "0 0 0 1px #3B2A5E"

    /* continue button (purple gradient) */
    continueBtn.style.backgroundColor = "#7C3AED"
    continueBtn.style.backgroundImage = "linear-gradient(135deg, #A855F7, #6D28D9)"
    continueBtn.style.color = "white"

    /* link */
    linkA.style.color = "#C084FC"

    /* theme box (sun / moon) */
    themeBox.style.backgroundColor = "#3B2A5E"   // the line between sun and moon
    themeBox.style.borderColor = "#3B2A5E"

    /* 1 2 3 buttons */
    panel.style.backgroundColor = "#1F1833"
    num1.style.backgroundColor = "#2E2350"
    num1.style.color = "#E9D5FF"
    num2.style.backgroundColor = "#2E2350"
    num2.style.color = "#E9D5FF"
    num3.style.backgroundColor = "#2E2350"
    num3.style.color = "#E9D5FF"

    /* image glow */
    cadr.style.boxShadow = "0px 10px 40px rgba(168,85,247,0.55)"
}

function light(){
    /* "" means: remove my inline style, go back to the CSS values */
    document.body.style.backgroundColor = ""
    form.style.backgroundColor = ""
    form.style.color = ""
    form.style.boxShadow = ""
    logo.style.filter = ""

    btn.style.backgroundColor = ""
    btn.style.color = ""
    btn.style.boxShadow = ""
    btn2.style.backgroundColor = ""
    btn2.style.color = ""
    btn2.style.boxShadow = ""
    icon.style.filter = ""

    label1.style.color = ""
    label2.style.color = ""
    label3.style.color = ""

    inpt.style.backgroundColor = ""
    inpt.style.color = ""
    inpt.style.boxShadow = ""

    continueBtn.style.backgroundColor = ""
    continueBtn.style.backgroundImage = ""
    continueBtn.style.color = ""

    linkA.style.color = ""

    themeBox.style.backgroundColor = ""
    themeBox.style.borderColor = ""

    panel.style.backgroundColor = ""
    num1.style.backgroundColor = ""
    num1.style.color = ""
    num2.style.backgroundColor = ""
    num2.style.color = ""
    num3.style.backgroundColor = ""
    num3.style.color = ""

    cadr.style.boxShadow = ""
}

/* ---------- EMAIL CHECK ---------- */

/* real email shape: name @ domain . ending (2+ letters), no spaces */
function isRealEmail(value){
    return /^[^\s@]+@([^\s@.]+\.)+[^\s@.]{2,}$/.test(value)
}

/* runs every time you type in the email input */
function checkEmail(){
    const value = inpt.value.trim()
    const ok = isRealEmail(value)

    continueBtn.disabled = !ok                              // button only works if the email is OK
    continueBtn.style.opacity = ok ? "1" : "0.5"
    continueBtn.style.cursor = ok ? "pointer" : "not-allowed"

    /* show the red message only if he typed something and it is wrong */
    label3.style.display = (value !== "" && !ok) ? "block" : "none"
}
checkEmail()   // start with the button disabled

/* ---------- GO TO THE HOMEPAGE ---------- */

/* runs when you click "Continue with email" or press Enter */
function continueEmail(){
    const value = inpt.value.trim()
    if (!isRealEmail(value)) return            // not a real email = stay on this page
    window.location.href = "homepage.html"     // teleport to the homepage
}
