# サービスの追加と更新

[MCPサービス一覧](README.md)へのサービスの追加と更新は、PRで受け付けています。

English: [Adding or updating a service](#english)

## 条件

PRには、次の2つのURLを記載してください。どちらも内容を確認してからマージします。

1. **MCPNaviの掲載ページのURL**。未掲載のサービスは、先に[掲載依頼フォーム](https://mcpnavi.jp/forms/listing-request/)から依頼してください。
2. **MCPNaviへのリンクがあるページのURL**。提供元のサイトから、MCPNaviの掲載ページへリンクしてください。掲載バッジと文字リンクのどちらでもかまいません。GitHubのREADMEや、MCPNaviの掲載ページ自体は対象外です。

MCPNaviへの掲載にリンクは必要ありません。この一覧にも載せたい場合に、mcpnavi.jpの運営を応援する方法としてお願いしています。

## 書き方

`README.md`に、1つのサービスを1行で書きます。

```markdown
- [サービス名](https://example.com/) - サービスでできることを1文で説明します。
```

- リンク先は、サービスの公式サイト、ドキュメント、リポジトリのいずれかにしてください。
- 説明は1文にまとめ、宣伝の表現は使わないでください。日本語での記載をお願いしていますが、英語でもかまいません。
- 提供の終了が決まっている場合は、同じ行に終了日を書いてください。

## 追加する場所

- 提供元に国内法人があるサービス、または日本語ドキュメントがあるサービスは、「国内法人または日本語ドキュメントのあるサービス」に追加してください。それ以外は「そのほかのサービス」に追加してください。
- 最も近いカテゴリを1つ選び、名前順になる位置に追加してください。

## 手順

1. リポジトリをフォークし、ブランチを作成します。
2. `README.md`を編集します。
3. PRを作成し、テンプレートの項目を記入します。

## ライセンス

この一覧は[CC BY 4.0](LICENSE)で公開しています。利用するときは、「MCPNavi」または「mcpnavi.jp」の名前と、このリポジトリへのリンクを記載してください。PRの内容も、同じライセンスで公開します。

## <a name="english"></a>Adding or Updating a Service (English)

To add or update a service in [the list](README.md), open a pull request.

### Requirements

Include these two URLs in the pull request. We check both before we merge.

1. **The URL of your listing on MCPNavi.** If the service has no listing yet, first send the [listing request form](https://mcpnavi.jp/forms/en/listing-request/).
2. **The URL of the page that links to MCPNavi.** This is a page on the provider's own site that links to your MCPNavi listing. Use the listing badge or a text link. A GitHub README or the MCPNavi listing itself does not count.

A listing on MCPNavi does not need a link. If you also want to be in this list, we ask for a link as a way to support mcpnavi.jp.

### Entry format

Write one service on one line in `README.md`:

```markdown
- [Service name](https://example.com/) - One sentence that says what the service does.
```

- Link to the service's official site, documentation or repository.
- Write one plain sentence with no marketing language. Japanese is preferred, and English is also accepted.
- If the service has an announced end date, state the date on the same line.

### Where to add it

- If the provider has a legal entity in Japan, or the service has documentation in Japanese, add it to [国内法人または日本語ドキュメントのあるサービス](README.md#japan). Otherwise, add it to [そのほかのサービス](README.md#others).
- Choose the one closest category, and keep the entries in name order.

### Steps

1. Fork the repository and create a branch.
2. Edit `README.md`.
3. Open a pull request and fill in the template.

### License

This list is published under [CC BY 4.0](LICENSE). When you reuse it, credit "MCPNavi" or "mcpnavi.jp" and link to this repository. Contributions are published under the same license.
