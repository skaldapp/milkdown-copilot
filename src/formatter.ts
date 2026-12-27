export class CompletionFormatter {
  private formattedCompletion = "";

  constructor(completion: string) {
    this.formattedCompletion = completion;
  }

  public build(): string {
    return this.formattedCompletion;
  }

  public removeExcessiveNewlines(): this {
    this.formattedCompletion = this.formattedCompletion.replace(
      /\n{3,}/g,
      "\n\n",
    );
    return this;
  }

  public removeInvalidLineBreaks(): this {
    this.formattedCompletion = this.formattedCompletion.trimEnd();
    return this;
  }

  public removeMarkdownCodeSyntax(): this {
    this.formattedCompletion = this.removeMarkdownCodeBlocks(
      this.formattedCompletion,
    );
    return this;
  }

  public setCompletion(completion: string): this {
    this.formattedCompletion = completion;
    return this;
  }

  private removeMarkdownCodeBlocks(text: string): string {
    const lines = text.split("\n");
    const result: string[] = [];
    let inCodeBlock = false;

    for (const line of lines) {
      const isCodeBlockStart = line.trim().startsWith("```");

      if (isCodeBlockStart && !inCodeBlock) {
        inCodeBlock = true;
        continue;
      }

      if (isCodeBlockStart && inCodeBlock) {
        inCodeBlock = false;
        continue;
      }

      result.push(line);
    }

    return result.join("\n");
  }
}
