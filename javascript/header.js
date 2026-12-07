// let header = document.getElementById("header");

// let contentNav = `
// <nav>
//     <div id="left-side">
//         <h1>Highland Cow</h1>
//         <h5>Tournament</h5>
//     </div>
//     <div id="right-side">
//         <a href="nav.html" id="start-Button">
//         Start
//         </a>

//         <a href="season.html" id="season-Button">
//         Season
//         </a>

//         <a href="event_page.html" id="event-Button">
//         Event
//         </a>

//         <a href="clanPage.html" id="clans-Button">
//         Clans
//         </a>
        
//         <a href="history.html" id="history-Button">
//         History
//         </a>
//     </div>
// </nav>
// `

// function createHeader() {
//     header.innerHTML = contentNav;
// };
// createHeader()

let header = document.getElementById("header");
const inHtmlFolder = window.location.pathname.includes("/html/");
const toHtml = inHtmlFolder ? "" : "html/";
const toRoot = inHtmlFolder ? "../" : "";

let contentNav = `
<nav>
    <div id="left-side">
        <h1>Highland Cow</h1>
        <h5>Tournament</h5>
    </div>
    <div id="right-side">
        <a href="${toRoot}index.html" id="start-Button">
        Start
        </a>

        <a href="${toHtml}season.html" id="season-Button">
        Season
        </a>

        <a href="${toHtml}event_page.html" id="event-Button">
        Event
        </a>

        <a href="${toHtml}clan.html" id="clans-Button">
        Clans
        </a>
        
        <a href="${toHtml}history.html" id="history-Button">
        History
        </a>
    </div>
</nav>
`;

function createHeader() {
    if (header) {
        header.innerHTML = contentNav;
    }
}
createHeader();
