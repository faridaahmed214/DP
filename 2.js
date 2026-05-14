class Document {
  #header;
  #footer;
  #pages;
  #text;

  constructor({ header, footer, pages, text }) {
    this.#header = header;
    this.#footer = footer;
    this.#pages = pages;
    this.#text = text;
  }

  cloneBuilder() {
    return new Document.Builder()
      .header(this.#header)
      .footer(this.#footer)
      .pages(this.#pages)
      .text(this.#text);
  }

  toString() {
    return `Document {
  header : ${this.#header} 
  footer : ${this.#footer}
  pages  : ${this.#pages}
  text   : ${this.#text}
}`;
  }

  static get Builder() {
    return class {
      #header = "Default Header";
      #footer = "Default Footer";
      #pages = 1;
      #text = "";

      header(val) {
        this.#header = val;
        return this;
      }
      footer(val) {
        this.#footer = val;
        return this;
      }
      pages(val) {
        this.#pages = val;
        return this;
      }
      text(val) {
        this.#text = val;
        return this;
      }

      build() {
        return new Document({
          header: this.#header,
          footer: this.#footer,
          pages: this.#pages,
          text: this.#text,
        });
      }
    };
  }
}



const original = new Document.Builder()
  .header("Annual Report 2024")
  .footer("Confidential")
  .pages(10)
  .text("This is the original report content.")
  .build();

console.log("Original:\n" + original);

const revised = original
  .cloneBuilder()
  .header("Annual Report 2024 — Revised")
  .pages(12)
  .build();

console.log("Revised:\n" + revised);

const summary = original
  .cloneBuilder()
  .header("Annual Report 2024 — Summary")
  .pages(2)
  .text("Executive summary only.")
  .build();

console.log("Summary:\n" + summary);
