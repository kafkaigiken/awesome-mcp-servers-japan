# MCPサービス一覧

[MCPNavi](https://mcpnavi.jp/) に掲載しているMCPサービスの一覧です。

MCP（Model Context Protocol）は、ChatGPTやClaudeなどのAIエージェントにデータやツールをつなぐための仕組みです。

この一覧では、提供元に国内法人があるサービス、または日本語ドキュメントがあるサービスを先頭にまとめ、そのほかのサービスを続けて掲載しています。

English: [About this list](#english)

## 掲載している情報について

各サービスの値は、サーバー本体、GitHub、npm、PyPI、公式サイトの公開ページから読み取っています。サービスごとに情報確認日を付けています。

「不明」は空欄ではありません。公開ページから値を確認できなかったという意味です。各項目の意味と確認方法は、[掲載されているデータについて](https://mcpnavi.jp/criteria/)に記載しています。

情報確認日より後に、提供元が仕様や料金を変えることがあります。導入する前に、公式サイトで最新の情報を確認してください。

## 掲載の条件

次の2つを満たすサービスを掲載しています。

1. MCPNaviに掲載されているサービスであること。未掲載のサービスは、[掲載依頼フォーム](https://mcpnavi.jp/forms/listing-request/)から依頼できます。
2. 提供元のサイトに、MCPNaviの掲載ページへのリンクがあること。掲載バッジか、文字リンクのどちらかでお願いします。

提供元に国内法人があるサービス、日本語ドキュメントがあるサービスは、「国内法人または日本語ドキュメントのあるサービス」にまとめています。

## 訂正について

このファイルはMCPNaviのデータから自動生成しています。そのため、プルリクエストでの編集は、次の生成で上書きされます。値を訂正したい場合は、訂正したい値と、その値が書かれている公開ページのURLを添えて、info@mcpnavi.jp までご連絡ください。

## <a name="english"></a>About This List (English)

This is the list of MCP services on [MCPNavi](https://mcpnavi.jp/en/), a directory of MCP services for readers in Japan. The entries are written in Japanese. Each service name links to its page on MCPNavi, and every page has an English version under `https://mcpnavi.jp/en/`.

The list has two parts:

- [国内法人または日本語ドキュメントのあるサービス](#japan): services whose provider has a legal entity in Japan, or that have documentation in Japanese.
- [そのほかのサービス](#others): every other service.

### How to read an entry

Every value was read from a public page: the server itself, GitHub, npm, PyPI or the official site. Each service shows the date its values were last checked. A provider may have changed its specification or pricing after that date, so check the official site before you adopt a service. [About the data](https://mcpnavi.jp/en/criteria/) explains each field.

| Japanese | English | Meaning |
|---|---|---|
| 提供元 | Provider | Who provides the service. |
| 提供形態 | Hosting | Who runs the server: URLで接続 (connect by URL), 自分で動かす (run it yourself), or both. |
| 認証方式 | Authentication | OAuth 2.1, OAuth 2.0, APIキー (API key) or なし (none). |
| 国内法人 | Japanese entity | Whether the provider has a legal entity in Japan. |
| 日本語ドキュメント | Japanese documentation | Whether the official documentation is available in Japanese. |
| 日本語サポート | Japanese support | Whether a contact or support page is available in Japanese. |
| 情報確認日 | Last checked | The date the values of the service were last checked. |

あり means yes and なし means no. 不明 (unknown) is not a blank: it states that the public pages did not give the value. 対象外 means that the field does not apply.

### How to list a service

A service is listed here when it meets two conditions:

1. The service is listed on MCPNavi. To ask for a listing, use the [listing request form](https://mcpnavi.jp/forms/en/listing-request/).
2. The provider's site links to the service's page on MCPNavi. Use the listing badge from that page, or a text link.

### Corrections

This file is generated from the MCPNavi data, so the next generation replaces any edit made by pull request. To correct a value, write to info@mcpnavi.jp with the address of the public page that states it.

## 目次

680件のサービスを、カテゴリごとに名前順で掲載しています。

- [国内法人または日本語ドキュメントのあるサービス](#japan)（427件）
  - [開発ツール](#japan-dev-tools)（68件）
  - [バージョン管理](#japan-version-control)（3件）
  - [データベース](#japan-databases)（18件）
  - [クラウド基盤](#japan-cloud)（24件）
  - [検索・Web取得](#japan-web-search)（21件）
  - [ファイル・ストレージ](#japan-files-storage)（9件）
  - [コミュニケーション](#japan-communication)（21件）
  - [プロジェクト管理](#japan-project-management)（15件）
  - [ドキュメント・ナレッジ](#japan-knowledge)（65件）
  - [ブラウザ自動化](#japan-browser-automation)（2件）
  - [監視・可観測性](#japan-observability)（6件）
  - [セキュリティ](#japan-security)（9件）
  - [決済・金融](#japan-payments)（20件）
  - [CRM・営業](#japan-crm-sales)（26件）
  - [マーケティング・SEO](#japan-marketing-seo)（24件）
  - [デザイン](#japan-design)（6件）
  - [データ分析](#japan-data-analytics)（51件）
  - [AI・機械学習](#japan-ai-ml)（3件）
  - [生産性](#japan-productivity)（16件）
  - [地図・位置情報](#japan-maps-location)（13件）
  - [メディア](#japan-media)（5件）
  - [インフラ・IaC](#japan-infrastructure)（2件）
- [そのほかのサービス](#others)（253件）
  - [開発ツール](#others-dev-tools)（48件）
  - [バージョン管理](#others-version-control)（2件）
  - [データベース](#others-databases)（23件）
  - [クラウド基盤](#others-cloud)（7件）
  - [検索・Web取得](#others-web-search)（20件）
  - [ファイル・ストレージ](#others-files-storage)（5件）
  - [コミュニケーション](#others-communication)（13件）
  - [プロジェクト管理](#others-project-management)（13件）
  - [ドキュメント・ナレッジ](#others-knowledge)（16件）
  - [ブラウザ自動化](#others-browser-automation)（3件）
  - [監視・可観測性](#others-observability)（7件）
  - [セキュリティ](#others-security)（11件）
  - [決済・金融](#others-payments)（11件）
  - [CRM・営業](#others-crm-sales)（5件）
  - [マーケティング・SEO](#others-marketing-seo)（7件）
  - [デザイン](#others-design)（8件）
  - [データ分析](#others-data-analytics)（21件）
  - [AI・機械学習](#others-ai-ml)（11件）
  - [生産性](#others-productivity)（13件）
  - [地図・位置情報](#others-maps-location)（5件）
  - [メディア](#others-media)（3件）
  - [インフラ・IaC](#others-infrastructure)（1件）

## <a name="japan"></a>国内法人または日本語ドキュメントのあるサービス

### <a name="japan-dev-tools"></a>開発ツール

- [Angular CLI MCP](https://mcpnavi.jp/servers/angular-cli-mcp/) ― Angular プロジェクトの一覧、開発サーバー、ビルドとテストの実行、ドキュメント検索を AI エージェントから使う公式サーバー。Angular CLI の npx @angular/cli mcp で動かす。（[公式サイト](https://angular.dev/)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [AWX MCP Server](https://mcpnavi.jp/servers/lycorp-awx-mcp/) ― AWX（Ansible の自動化基盤）の REST API v2 を通じて、失敗したジョブの確認、実行ログの取得、ジョブテンプレートやインベントリの操作を AI エージェントから行うオープンソースのサーバー。利用者の AWX トークンと権限で動き、読み取り専用モードも選べる。PyPI には未公開で、GitHub から uvx で起動する。（[公式サイト](https://github.com/lycorp-jp/awx-mcp)）
  - 提供元: [LINEヤフー株式会社](https://mcpnavi.jp/providers/lycorp/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Carbon MCP](https://mcpnavi.jp/servers/carbon-mcp/) ― Carbon Design System のコンポーネント、トークン、アイコンを調べ、ドキュメントの質問に答え、UI コードを生成するための IBM のリモートサーバー。IBMid でサインインする。（[公式サイト](https://www.carbondesignsystem.com/getting-started/carbon-mcp/onboarding-and-setup)）
  - 提供元: [IBM](https://mcpnavi.jp/providers/ibm/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [cccskills MCP](https://mcpnavi.jp/servers/cccskills-mcp/) ― Agent Skills のマーケット cccskills に載っているスキルを AI エージェントから日本語で検索し、実行スコアや判定結果を確認できる公式リモートサーバー。API キーなしでも 1 時間 20 回まで試せて、無料の API キーで 1 日 50 回まで使える。（[公式サイト](https://cccskills.com/)）
  - 提供元: [株式会社ウォーカー](https://mcpnavi.jp/providers/walker-co-jp/) / 提供形態: URLで接続 / 認証方式: なし、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Chrome DevTools MCP](https://mcpnavi.jp/servers/chrome-devtools-mcp/) ― Chrome DevTools でページの操作、計測、デバッグを行う Google のサーバー。（[公式サイト](https://developer.chrome.com/docs/devtools/agents)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Cloud Run MCP server](https://mcpnavi.jp/servers/cloud-run-mcp/) ― アプリを Cloud Run にデプロイする操作を AI エージェントから行う Google の公式サーバー。手元で起動し、gcloud のログイン情報を使う。（[公式サイト](https://github.com/GoogleCloudPlatform/cloud-run-mcp)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: 自分で動かす / 認証方式: OAuth 2.0 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Concord MCP](https://mcpnavi.jp/servers/concord-mcp/) ― 別々の AI コーディングエージェント同士がメッセージを送り合い、作業を調整するための、手元で動かすサーバー。MIT ライセンスで公開されている。（[公式サイト](https://getconcord.ai/)）
  - 提供元: [Concord AI](https://mcpnavi.jp/providers/concord-ai/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Context7 MCP](https://mcpnavi.jp/servers/context7-mcp/) ― ライブラリの最新ドキュメントを取得する Upstash のサーバー。リモート接続とローカル起動に対応。（[公式サイト](https://context7.com)）
  - 提供元: [Upstash](https://mcpnavi.jp/providers/upstash/) / 提供形態: URLで接続、自分で動かす / 認証方式: APIキー / 国内法人: なし / 日本語ドキュメント: あり / 日本語サポート: なし / 情報確認日: 2026年12月23日
- [debuff MCP](https://mcpnavi.jp/servers/debuff-mcp/) ― 2D Web ゲームのエンジン debuff で作ったゲームの状態、画面、エラー、調整できるパラメーターを AI エージェントから読み、入力の送信やパラメーターの調整、シナリオテストで試遊と調整をするローカルサーバー。ゲームのフォルダーで起動する。（[公式サイト](https://debuff.jp/)）
  - 提供元: [debuffjp](https://mcpnavi.jp/providers/debuffjp/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Dev Box MCP Server](https://mcpnavi.jp/servers/microsoft-dev-box-mcp/) ― Microsoft Dev Box の開発用マシン、構成、プールを AI エージェントから管理する Microsoft のローカルサーバー。Azure サブスクリプションと Dev Center が必要。（[公式サイト](https://www.npmjs.com/package/@microsoft/devbox-mcp)）
  - 提供元: [Microsoft](https://mcpnavi.jp/providers/microsoft/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Developer Knowledge MCP](https://mcpnavi.jp/servers/google-developer-knowledge-mcp/) ― Firebase、Google Cloud、Android、Google Maps Platform などの Google 公式開発者ドキュメントを AI エージェントから検索、取得する Google のリモートサーバー。（[公式サイト](https://developers.google.com/knowledge/mcp)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: URLで接続 / 認証方式: APIキー、OAuth 2.0、なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [DocRelay MCP](https://mcpnavi.jp/servers/docrelay-mcp/) ― 帳票発行 API DocRelay のテンプレートの作成、レイアウトの編集と公開、帳票（PDF・Excel・Word・CSV）の発行、発行履歴の確認を AI エージェントから行う公式リモートサーバー。権限は管理画面と同じロールで判定される。（[公式サイト](https://docrelay.jp/)）
  - 提供元: [シャノン合同会社](https://mcpnavi.jp/providers/shannon/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [e-SCOTT Smart Knowledge MCP](https://mcpnavi.jp/servers/e-scott-smart-knowledge-mcp/) ― 決済サービス e-SCOTT Smart の接続仕様書を AI エージェントから検索する公式リモートサーバー。認証は不要。（[公式サイト](https://developer.splinks.co.jp/solution-support/mcp-server)）
  - 提供元: [SP.LINKS株式会社](https://mcpnavi.jp/providers/splinks/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [ecforce Dev MCP Server](https://mcpnavi.jp/servers/ecforce-dev-mcp/) ― ecforce のテーマ開発のために、ecforce 共通の FAQ、テーマガイド、Liquid 仕様を AI エージェントから参照する公式リモートサーバー。読み取り専用で認証は不要。ショップサイトのテーマが対象で、LPテンプレートは対象外。（[公式サイト](https://docs.ec-force.com/ecforce_theme_guide/dev_mcp)）
  - 提供元: [株式会社SUPER STUDIO](https://mcpnavi.jp/providers/super-studio/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [EDINET DB MCP](https://mcpnavi.jp/servers/edinet-db-mcp/) ― 上場 3,800 社の EDINET データを OAuth 付きのリモートサーバーで提供。（[公式サイト](https://edinetdb.jp)）
  - 提供元: [Cabocia inc.](https://mcpnavi.jp/providers/cabocia-inc/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.0、APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [EDINET MCP](https://mcpnavi.jp/servers/edinet-mcp/) ― EDINET の XBRL を解析し、日本の有価証券報告書の財務データを AI エージェントに渡すサーバー。（[公式サイト](https://pypi.org/project/edinet-mcp/)）
  - 提供元: [ajtgjmdjp](https://mcpnavi.jp/providers/ajtgjmdjp/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [el-mcp-server](https://mcpnavi.jp/servers/el-mcp-server/) ― ECHONET Lite の仕様（MRA）とメーカーコードを AI エージェントから検索し、同じ LAN の ECHONET Lite 機器を探して値の取得や操作をし、echonet.jp の認証製品を探すローカルサーバー。蓄電池やエアコンなどの状態をダッシュボードで表示するツールもある。（[公式サイト](https://github.com/thekuwayama/el-mcp-server)）
  - 提供元: [thekuwayama](https://mcpnavi.jp/providers/thekuwayama/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Everything MCP Server](https://mcpnavi.jp/servers/everything-mcp-server/) ― 全ツール種別を試すための参照実装。クライアントの動作確認に使う。（[公式サイト](https://modelcontextprotocol.io)）
  - 提供元: [Anthropic (Model Context Protocol)](https://mcpnavi.jp/providers/anthropic-model-context-protocol/) / 提供形態: 自分で動かす / 認証方式: なし、APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Fetch MCP Server](https://mcpnavi.jp/servers/fetch-mcp-server/) ― 指定した URL を取得し、Markdown に変換して返す参照実装。（[公式サイト](https://modelcontextprotocol.io)）
  - 提供元: [Anthropic (Model Context Protocol)](https://mcpnavi.jp/providers/anthropic-model-context-protocol/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Figma MCP サーバー](https://mcpnavi.jp/servers/figma-mcp-official/) ― Figma のデザインの情報を AI エージェントに渡し、キャンバスへの書き込みもできる Figma の公式リモートサーバー。Figma デスクトップアプリで動くサーバーもあり、こちらは有料プランの Dev または Full シートが必要。（[公式サイト](https://www.figma.com/)）
  - 提供元: [Figma, Inc.](https://mcpnavi.jp/providers/figma-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Filesystem MCP Server](https://mcpnavi.jp/servers/filesystem/) ― 許可したディレクトリ内のファイルを読み書きする参照実装。手元のPCで動き、データは外部へ送られない。（[リポジトリ](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem)）
  - 提供元: [Anthropic (Model Context Protocol)](https://mcpnavi.jp/providers/anthropic-model-context-protocol/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [fincode MCP Server](https://mcpnavi.jp/servers/fincode-mcp/) ― fincode byGMO の決済 URL 作成 API を AI エージェントから呼び出し、その API 仕様についての質問に答える公式ローカルサーバー。既定では fincode のテスト環境に接続する。（[公式サイト](https://www.fincode.jp/)）
  - 提供元: [GMOイプシロン株式会社](https://mcpnavi.jp/providers/gmo-epsilon/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Firebase MCP サーバー](https://mcpnavi.jp/servers/firebase-mcp-server/) ― Firebase のプロジェクト、Authentication、Cloud Firestore、セキュリティルールなどを AI エージェントから扱う Google の公式ローカルサーバー。Firebase CLI のログイン情報で動く。（[公式サイト](https://firebase.google.com/docs/ai-assistance/mcp-server)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Git MCP Server](https://mcpnavi.jp/servers/git/) ― ローカルの Git リポジトリを読み取り、検索、操作する参照実装。（[リポジトリ](https://github.com/modelcontextprotocol/servers/tree/main/src/git)）
  - 提供元: [Anthropic (Model Context Protocol)](https://mcpnavi.jp/providers/anthropic-model-context-protocol/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [GitLab MCP server](https://mcpnavi.jp/servers/gitlab-mcp-server/) ― GitLab のイシュー、マージリクエスト、リポジトリ、CI/CD を AI エージェントから扱う公式リモートサーバー。GitLab.com のほか、Self-Managed と Dedicated では自社のインスタンスの /api/v4/mcp に接続する。（[公式サイト](https://about.gitlab.com/)）
  - 提供元: [GitLab Inc.](https://mcpnavi.jp/providers/gitlab-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0、APIキー / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [HubSpot Developer MCP サーバー](https://mcpnavi.jp/servers/hubspot-developer-mcp/) ― AI コーディングエージェントを HubSpot の開発者プラットフォームにつなぎ、プロジェクトの設定やアプリ、カード、Web サイトモジュールのデプロイを行う HubSpot の公式ローカルサーバー。HubSpot CLI に含まれる。（[公式サイト](https://developers.hubspot.com/)）
  - 提供元: [HubSpot, Inc.](https://mcpnavi.jp/providers/hubspot-inc/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [IT連携マップ MCP サーバー](https://mcpnavi.jp/servers/renkeimap-mcp/) ― 日本の業務システムの API・認証方式・接続方式・稼働状況・障害履歴を、出典と調査日つきで AI エージェントから引ける IT連携マップの公式リモートサーバー。ツールはすべて読み取り専用で、接続元ごとに 1 日 500 回まで。（[公式サイト](https://renkeimap.jp/)）
  - 提供元: [MaxOur.com](https://mcpnavi.jp/providers/maxourcom/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [J-MCP-Server](https://mcpnavi.jp/servers/j-mcp-server/) ― 日本語の一般的なツールをつなぐサーバー。（[リポジトリ](https://github.com/AringaRosa9/J-MCP-Server)）
  - 提供元: [AringaRosa9](https://mcpnavi.jp/providers/aringarosa9/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [J-Quants MCP](https://mcpnavi.jp/servers/j-quants-mcp/) ― J-Quants API で日本株の株価履歴、財務、スクリーニング、ローソク足チャートを扱うサーバー。（[公式サイト](https://shigechika.github.io/jquants-mcp/)）
  - 提供元: [shigechika](https://mcpnavi.jp/providers/shigechika/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [j-quants-doc-mcp](https://mcpnavi.jp/servers/j-quants-doc-mcp/) ― J-Quants API のドキュメントを AI エージェントから検索し、エンドポイントの詳細やサンプルコードを得るローカルサーバー。（[公式サイト](https://jpx-jquants.com/)）
  - 提供元: [株式会社JPX総研](https://mcpnavi.jp/providers/jpx/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan EDINET MCP](https://mcpnavi.jp/servers/japan-edinet-mcp/) ― EDINET と連携し、有価証券報告書と決算短信を AI エージェントに渡すサーバー。（[リポジトリ](https://github.com/shinogw/japan-edinet-mcp)）
  - 提供元: [shinogw](https://mcpnavi.jp/providers/shinogw/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan IR Search](https://mcpnavi.jp/servers/japan-ir-search/) ― AI エージェントから日本企業の有価証券報告書を全文検索できるサーバー。（[リポジトリ](https://github.com/y0mulab/japan-ir-search)）
  - 提供元: [y0mulab](https://mcpnavi.jp/providers/y0mulab/) / 提供形態: URLで接続、自分で動かす / 認証方式: なし、APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Tariff MCP](https://mcpnavi.jp/servers/japan-tariff-mcp/) ― 日本の関税率をキーワードから検索するサーバー。（[公式サイト](https://qlitre.me/)）
  - 提供元: [qlitre](https://mcpnavi.jp/providers/qlitre/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japanese Text Analyzer](https://mcpnavi.jp/servers/japanese-text-analyzer/) ― 日本語テキストを形態素解析するサーバー。（[リポジトリ](https://github.com/Mistizz/mcp-JapaneseTextAnalyzer)）
  - 提供元: [Mistizz](https://mcpnavi.jp/providers/mistizz/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [JP Lit MCP](https://mcpnavi.jp/servers/jp-lit-mcp/) ― 日本の学術文献とデジタルアーカイブを調べるサーバー。（[リポジトリ](https://github.com/itarunnn/jp-lit-mcp)）
  - 提供元: [itarunnn](https://mcpnavi.jp/providers/itarunnn/) / 提供形態: 自分で動かす / 認証方式: なし、APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [JP Onomatopoeia MCP](https://mcpnavi.jp/servers/jp-onomatopoeia-mcp/) ― 日本語のオノマトペを、綴りではなく場面から検索するサーバー。161 語を収録。（[リポジトリ](https://github.com/h-kazuki-pixel/jp-onomatopoeia-mcp-server)）
  - 提供元: [h-kazuki-pixel](https://mcpnavi.jp/providers/h-kazuki-pixel/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Kids Stay MCP](https://mcpnavi.jp/servers/kids-stay-mcp/) ― 子供連れで泊まれる日本のホテル 2,000 件以上を、50 以上の条件で公式情報から確認したデータで返すサーバー。（[公式サイト](https://kids-stay.com/en/mcp/)）
  - 提供元: [sitebox](https://mcpnavi.jp/providers/sitebox/) / 提供形態: URLで接続、自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Kotlin PSI MCP Server](https://mcpnavi.jp/servers/kotlin-psi-mcp-server/) ― Kotlin のソースコードを解析し、AI エージェントにコード構造を渡すメルカリのサーバー。（[リポジトリ](https://github.com/mercari/kotlin-psi-mcp)）
  - 提供元: [株式会社メルカリ](https://mcpnavi.jp/providers/mercari/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Kuroco Admin MCP](https://mcpnavi.jp/servers/kuroco-admin-mcp/) ― ヘッドレス CMS の Kuroco で、コンテンツ、メンバー、サイトや API の設定の参照・登録・更新・削除を AI エージェントから行う公式リモートサーバー。接続先はサイトごとの https://<サイトキー>.g.kuroco.app/direct/rcms_api/admin_mcp/x/all で、OAuth で認証し、/readonly を付けると読み取り専用になる。（[公式サイト](https://kuroco.app/ja/)）
  - 提供元: [株式会社ディバータ](https://mcpnavi.jp/providers/diverta/) / 提供形態: 不明 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [mabl MCP](https://mcpnavi.jp/servers/mabl-mcp/) ― テスト自動化サービス mabl のテストの作成、実行、結果の分析を AI エージェントから行うリモートサーバー。OAuth または API キーで接続する。（[公式サイト](https://www.mabl.com/ja)）
  - 提供元: [mabl Inc.](https://mcpnavi.jp/providers/mabl-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年11月26日
- [MagicPod MCPサーバー](https://mcpnavi.jp/servers/magicpod-mcp-server/) ― テスト自動化サービス MagicPod のテストケースの作成・編集・実行、共有ステップの編集、テスト実行結果の取得、UI 情報の取得を AI エージェントから行うリモートサーバー。（[公式サイト](https://magicpod.com/)）
  - 提供元: [株式会社MagicPod](https://mcpnavi.jp/providers/magicpod/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年11月26日
- [microCMS Document MCP Server](https://mcpnavi.jp/servers/microcms-document-mcp/) ― microCMS の公式ドキュメントを AI エージェントから検索・取得する公式サーバー。npx で手元に起動し、microCMS の仕様の確認や実装の手助けに使う。（[公式サイト](https://document.microcms.io/mcp-server/microcms-document-mcp-server)）
  - 提供元: [株式会社microCMS](https://mcpnavi.jp/providers/microcms/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [microCMS MCP](https://mcpnavi.jp/servers/microcms-remote-mcp/) ― microCMS のコンテンツ、メディア、API 設定、メンバーとロールを AI エージェントから取得・操作する公式リモートサーバー。接続先はサービスごとの https://mcp.microcms.io/mcp/<サービスID> で、API キーで認証する。ベータ版。（[公式サイト](https://microcms.io/)）
  - 提供元: [株式会社microCMS](https://mcpnavi.jp/providers/microcms/) / 提供形態: 不明 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Microsoft Learn MCP Server](https://mcpnavi.jp/servers/microsoft-learn-mcp/) ― Microsoft Learn のドキュメントとコードサンプルを AI エージェントから検索し、記事全文を取得する公式リモートサーバー。認証は不要で、料金はかからない。（[公式サイト](https://learn.microsoft.com/)）
  - 提供元: [Microsoft](https://mcpnavi.jp/providers/microsoft/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Mobile MCP](https://mcpnavi.jp/servers/mobile-mcp/) ― iOS と Android のシミュレーター、エミュレーター、実機のアプリを AI エージェントから操作するサーバー。画面のタップやスワイプ、スクリーンショット、アプリのインストールを扱い、npx で動かす。（[公式サイト](https://mobilenext.ai/)）
  - 提供元: [Mobile Next HQ, Inc.](https://mcpnavi.jp/providers/mobile-next-hq-inc/) / 提供形態: 自分で動かす / 認証方式: なし、APIキー / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: なし / 情報確認日: 2026年12月23日
- [Morisawa Fonts Webフォント MCPサーバー](https://mcpnavi.jp/servers/morisawa-fonts-webfont-mcp/) ― Morisawa Fonts の Web フォントのプロジェクトを AI エージェントから操作し、導入や管理を進める公式リモートサーバー。実験的な提供で、動作の保証や問い合わせへの対応はなく、Web フォントを使えるプランの契約と Morisawa ID が必要。（[公式サイト](https://morisawafonts.com/)）
  - 提供元: [株式会社モリサワ](https://mcpnavi.jp/providers/morisawa/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [NuGet MCP Server](https://mcpnavi.jp/servers/nuget-mcp-server/) ― NuGet パッケージの管理を AI エージェントから行う Microsoft のローカルサーバー。.NET 10 の dnx で動かす。（[公式サイト](https://www.nuget.org/packages/NuGet.Mcp.Server)）
  - 提供元: [Microsoft](https://mcpnavi.jp/providers/microsoft/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [obniz MCP Server](https://mcpnavi.jp/servers/obniz-mcp-server/) ― obniz Cloud の Hosted App にインストールされた obniz デバイスを AI エージェントから確認・操作する公式リモートサーバー。obniz Cloud で発行した App Token を Authorization ヘッダーで送って接続する。アルファ版で、仕様や可用性は保証されていない。（[公式サイト](https://docs.obniz.com/ja/developer/mcp-server/)）
  - 提供元: [株式会社obniz](https://mcpnavi.jp/providers/obniz/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Pangea MCP](https://mcpnavi.jp/servers/pangea-mcp/) ― コンテナホスティングの Pangea に AI エージェントからアプリをデプロイし、PostgreSQL や Redis、CI、ログ、ドメインなどを操作できる公式ローカルサーバー。無料の Free Sandbox プランから使える。（[公式サイト](https://pangea.host/)）
  - 提供元: [株式会社OND](https://mcpnavi.jp/providers/ond-inc/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: なし / 情報確認日: 2026年12月23日
- [Perplexity Ask MCP](https://mcpnavi.jp/servers/perplexity-ask-mcp/) ― Perplexity の検索 API をツールとして提供するサーバー。（[公式サイト](https://docs.perplexity.ai/guides/mcp-server)）
  - 提供元: [Perplexity](https://mcpnavi.jp/providers/perplexity/) / 提供形態: URLで接続、自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Printgraph MCP](https://mcpnavi.jp/servers/printgraph-mcp/) ― PDF 生成 API Printgraph の HTML テンプレートとワークフローを AI エージェントから作成、編集、実行する公式リモートサーバー。単発の PDF 生成は MCP からは行えず、API キーを使う API から実行する。（[公式サイト](https://printgraph.jp/)）
  - 提供元: [パーティーハード株式会社](https://mcpnavi.jp/providers/partyhard/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [SaaSus API MCP Server](https://mcpnavi.jp/servers/saasus-api-mcp-server/) ― SaaS 開発基盤 SaaSus Platform の API（認証、テナント、料金、メータリングなど）を AI エージェントから呼び出す公式サーバー。リポジトリを取得して手元で Node.js で起動し、SaaS ID、API キー、シークレットキーで接続する。送信上限と日次上限は SaaSus のプランごとに異なる。（[公式サイト](https://saasus.io/)）
  - 提供元: [株式会社アンチパターン](https://mcpnavi.jp/providers/anti-pattern/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [SealGate MCP](https://mcpnavi.jp/servers/sealgate-mcp/) ― 既存のログインにパスキーを足す API サービス SealGate の組織、プロジェクト、環境、API キー、利用者、パスキー、監査ログを AI エージェントから扱う公式リモートサーバー。管理画面のアカウントで OAuth 2.1 でログインし、できる操作は管理画面の役割で決まる。（[公式サイト](https://sealgate.jp/)）
  - 提供元: [シャノン合同会社](https://mcpnavi.jp/providers/shannon/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Sequential Thinking MCP Server](https://mcpnavi.jp/servers/sequential-thinking-mcp-server/) ― 段階的な思考をツールとして提供する参照実装。外部サービスには接続しない。（[公式サイト](https://modelcontextprotocol.io)）
  - 提供元: [Anthropic (Model Context Protocol)](https://mcpnavi.jp/providers/anthropic-model-context-protocol/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [SmartHR MCP Server](https://mcpnavi.jp/servers/smarthr-mcp-server/) ― 日本の人事 SaaS SmartHR を扱うサーバー。（[リポジトリ](https://github.com/Shiita999/mcp-server-smarthr)）
  - 提供元: [Shiita999](https://mcpnavi.jp/providers/shiita999/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [SORACOM Knowledge MCP サーバー](https://mcpnavi.jp/servers/soracom-knowledge-mcp/) ― SORACOM のサービスガイド、料金、IoT レシピ、API リファレンス、CLI コマンド、SAM 権限などの公式ドキュメントを AI エージェントから検索・参照する公式リモートサーバー。読み取り専用で、認証は不要。無償で、ベストエフォートとして提供されている。（[公式サイト](https://users.soracom.io/ja-jp/tools/soracom-knowledge-mcp-server/)）
  - 提供元: [株式会社ソラコム](https://mcpnavi.jp/providers/soracom/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Staddress Tools](https://mcpnavi.jp/servers/staddress-tools/) ― 日本語住所を AI で正規化、分解し、緯度経度、信頼度、住所コードを返す SDK、CLI、MCP のセット。（[公式サイト](https://staddress.com/api)）
  - 提供元: [StaddressAI](https://mcpnavi.jp/providers/staddressai/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Time MCP Server](https://mcpnavi.jp/servers/time-mcp-server/) ― 現在時刻の取得とタイムゾーン変換を行う参照実装。（[公式サイト](https://modelcontextprotocol.io)）
  - 提供元: [Anthropic (Model Context Protocol)](https://mcpnavi.jp/providers/anthropic-model-context-protocol/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [TRACERY MCP](https://mcpnavi.jp/servers/tracery-mcp/) ― システム開発のドキュメントサービス「TRACERY」の要件、設計書、データベース定義、用語集を AI エージェントから参照、更新する公式リモートサーバー。接続先はワークスペースごとの https://<ワークスペースのサブドメイン>.tracery.jp/mcp/。（[公式サイト](https://tracery.jp/)）
  - 提供元: [株式会社ビープラウド](https://mcpnavi.jp/providers/beproud/) / 提供形態: 不明 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Twilio Docs MCP](https://mcpnavi.jp/servers/twilio-docs-mcp/) ― Twilio の公開 API ドキュメントを AI エージェントから検索、参照する公式リモートサーバー。読み取り専用で認証は不要。パブリックベータ。（[公式サイト](https://www.twilio.com/docs/ai/mcp)）
  - 提供元: [Twilio Inc.](https://mcpnavi.jp/providers/twilio-inc/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Usakey MCP](https://mcpnavi.jp/servers/usakey-mcp/) ― 配布するソフトウェアにライセンス認証と遠隔停止を組み込む Usakey の製品とライセンスを AI エージェントから管理し、ライセンスの発行や一時停止、SDK の組み込みを頼める公式リモートサーバー。Usakey のアカウントでブラウザからログインして接続する。（[公式サイト](https://usakey.jp/)）
  - 提供元: [株式会社ウサギィ](https://mcpnavi.jp/providers/usagee/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Webhook Admin MCP](https://mcpnavi.jp/servers/webhook-admin-mcp/) ― Webhook の配信、再送信、監視を行う配信基盤 Webhook Admin の組織、プロジェクト、API キー、エンドポイントを AI エージェントから扱い、失敗した配信の再送信やプランの変更もできる公式リモートサーバー。管理画面のアカウントで OAuth でログインして使う。（[公式サイト](https://webhookadmin.com/)）
  - 提供元: [シャノン合同会社](https://mcpnavi.jp/providers/shannon/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [xiaozhi-esp32](https://mcpnavi.jp/servers/xiaozhi-esp32/) ― MCP に対応した ESP32 の音声チャットボット基盤。（[公式サイト](https://xiaozhi.me)）
  - 提供元: [78](https://mcpnavi.jp/providers/78/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [テキスト解析 MCP サーバ](https://mcpnavi.jp/servers/yahoo-jlp-text-analysis-mcp/) ― Yahoo!デベロッパーネットワークのテキスト解析 Web API（形態素解析、固有表現抽出など）を AI エージェントから使う公式リモートサーバー。Yahoo!デベロッパーネットワークで取得した Client ID を HTTP ヘッダーで送って接続し、利用ルールと利用制限はテキスト解析 Web API と同じ。（[公式サイト](https://developer.yahoo.co.jp/webapi/jlp/mcp-guide.html)）
  - 提供元: [LINEヤフー株式会社](https://mcpnavi.jp/providers/lycorp/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [ムームードメイン MCPサーバー](https://mcpnavi.jp/servers/muumuu-domain-mcp/) ― ムームードメインのドメイン検索と取得、保有ドメインと契約の確認、DNS レコードの設定を AI エージェントから行う公式リモートサーバー。MCP サーバーの利用は無料で、ドメインの取得には通常の料金がかかる。（[公式サイト](https://muumuu-domain.com/muumuu-domain-mcp/)）
  - 提供元: [GMOペパボ株式会社](https://mcpnavi.jp/providers/gmo-pepabo/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [メシウス MCPサーバー（SpreadJS）](https://mcpnavi.jp/servers/mescius-spreadjs-mcp/) ― SpreadJS の公式ドキュメント、API リファレンス、コード例を AI エージェントから参照できる公式リモートサーバー。パブリックプレビュー。SpreadJS のライセンスかトライアルライセンスを持つ利用者が、申請フォームで MCP トークンを取得して使う。（[公式サイト](https://demo.mescius.jp/mcp/docs/overview)）
  - 提供元: [メシウス株式会社](https://mcpnavi.jp/providers/mescius/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [配信プラグイン倉庫くん](https://mcpnavi.jp/servers/plugin-soko-kun/) ― OBS Studio 向けのオープンソースのプラグインを集めた非公式のレジストリを、AI エージェントから検索して詳細を読み、作者は自分の GitHub リポジトリを登録できるリモートサーバー。検索と閲覧はサインイン不要で、登録には GitHub でのサインインが要る。（[公式サイト](https://soko-kun.a11v.dev/)）
  - 提供元: [AllegroMoltoV](https://mcpnavi.jp/providers/allegromoltov/) / 提供形態: URLで接続 / 認証方式: なし、OAuth 2.1 / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [音のプラグイン倉庫くん](https://mcpnavi.jp/servers/audio-plugin-soko-kun/) ― VST 3、CLAP、LV2、Audio Unit のオープンソースのオーディオプラグインを集めた非公式のレジストリを、AI エージェントから検索して詳細を読み、作者は自分の GitHub リポジトリを登録できるリモートサーバー。検索と閲覧はサインイン不要で、登録には GitHub でのサインインが要る。（[公式サイト](https://audio-soko-kun.a11v.dev/)）
  - 提供元: [AllegroMoltoV](https://mcpnavi.jp/providers/allegromoltov/) / 提供形態: URLで接続 / 認証方式: なし、OAuth 2.1 / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="japan-version-control"></a>バージョン管理

- [Backlog MCP Server](https://mcpnavi.jp/servers/backlog-mcp-server/) ― Backlog の課題、コメント、Wiki、Git を AI エージェントから操作する Nulab 公式サーバー。（[リポジトリ](https://github.com/nulab/backlog-mcp-server)）
  - 提供元: [Nulab Inc.](https://mcpnavi.jp/providers/nulab-inc/) / 提供形態: 自分で動かす / 認証方式: APIキー、OAuth 2.0 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Git MCP Server](https://mcpnavi.jp/servers/git-mcp-server/) ― ローカルの Git リポジトリを読み取り、検索、操作する参照実装。（[公式サイト](https://modelcontextprotocol.io)）
  - 提供元: [Anthropic (Model Context Protocol)](https://mcpnavi.jp/providers/anthropic-model-context-protocol/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [GitHub MCP Server](https://mcpnavi.jp/servers/github-mcp-server/) ― GitHub の Issue、Pull Request、コード、Actions を操作する公式サーバー。リモート接続とローカル起動の両方に対応。（[リポジトリ](https://github.com/github/github-mcp-server)）
  - 提供元: [GitHub](https://mcpnavi.jp/providers/github/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日

### <a name="japan-databases"></a>データベース

- [ClickHouse MCP Server](https://mcpnavi.jp/servers/clickhouse-mcp-server/) ― ClickHouse に接続し、SQL を実行する公式サーバー。（[公式サイト](https://clickhouse.com)）
  - 提供元: [ClickHouse](https://mcpnavi.jp/providers/clickhouse/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Databricks マネージド MCP サーバー](https://mcpnavi.jp/servers/databricks-managed-mcp/) ― Databricks の Genie、Databricks SQL、Web 検索、コード実行、Slack や GitHub などの外部アプリを AI エージェントから使うリモートサーバー群。URL はワークスペースごとで https://<ワークスペースのホスト名>/ai-gateway/mcp-services/<MCP 名> の形。Genie One MCP は一般提供、Databricks SQL などはベータ。Genie Agent や Unity Catalog 関数の /api/2.0/mcp/... はパブリックプレビュー。（[公式サイト](https://docs.databricks.com/aws/en/generative-ai/mcp/managed-mcp)）
  - 提供元: [Databricks, Inc.](https://mcpnavi.jp/providers/databricks-inc/) / 提供形態: 不明 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Elastic Agent Builder MCP server](https://mcpnavi.jp/servers/elasticsearch-mcp-server/) ― Elastic Agent Builder のツールを MCP クライアントに公開する公式サーバー。接続先は利用者の Kibana の /api/agent_builder/mcp。（[公式サイト](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/mcp-server)）
  - 提供元: [Elastic](https://mcpnavi.jp/providers/elastic/) / 提供形態: 自分で動かす / 認証方式: APIキー、OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Google Cloud リモート MCP サーバー](https://mcpnavi.jp/servers/google-cloud-remote-mcp-servers/) ― BigQuery、Cloud Run、Cloud SQL、GKE、Firestore、Cloud Logging など Google Cloud の各プロダクトを AI エージェントから扱う Google のリモートサーバー群。プロダクトごとに https://<サービス>.googleapis.com/mcp のエンドポイントがあり、一部はプレビュー。（[公式サイト](https://docs.cloud.google.com/mcp/overview)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: 不明 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [gusuku Fluxon](https://mcpnavi.jp/servers/gusuku-fluxon/) ― kintone のアプリとレコードを、利用者本人の kintone 権限の範囲で AI エージェントから参照する公式リモートサーバー。接続先はテナントごとの URL（例 https://demo-tenant.mcp.gusuku.io/mcp）で、利用者画面に表示される。無料のフリープランは 3 ユーザーまでで、月間の呼び出し回数に上限がある。（[公式サイト](https://fluxon.gusuku.io/)）
  - 提供元: [R3 institute（r3-yamauchi）](https://mcpnavi.jp/providers/r3-institute/) / 提供形態: 不明 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [IBM watsonx.data MCP Server](https://mcpnavi.jp/servers/ibm-watsonxdata-mcp-server/) ― IBM watsonx.data のレイクハウスのカタログ、スキーマ、テーブルを調べ、SQL を実行するためのローカルサーバー。IBM Cloud の IAM API キーで接続する。（[公式サイト](https://github.com/IBM/ibm-watsonxdata-mcp-server)）
  - 提供元: [IBM](https://mcpnavi.jp/providers/ibm/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [KAKEN MCP Server](https://mcpnavi.jp/servers/kaken-mcp-server/) ― 科学研究費助成事業 (KAKEN) のデータベースを検索するサーバー。（[リポジトリ](https://github.com/masa-med-ai/kaken-mcp-server)）
  - 提供元: [masa-med-ai](https://mcpnavi.jp/providers/masa-med-ai/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [MCP Toolbox for Databases](https://mcpnavi.jp/servers/mcp-toolbox-for-databases/) ― データベースを 10 種類以上サポートする Google のオープンソースサーバー。（[公式サイト](https://mcp-toolbox.dev/documentation/introduction/)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: 自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [mcp-jp-fts](https://mcpnavi.jp/servers/mcp-jp-fts/) ― SQLite FTS5 と SudachiPy を使った日本語全文検索のサーバー。（[リポジトリ](https://github.com/syaryn/mcp-jp-fts)）
  - 提供元: [syaryn](https://mcpnavi.jp/providers/syaryn/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Microsoft Dataverse MCP Server](https://mcpnavi.jp/servers/microsoft-dataverse-mcp/) ― Microsoft Dataverse のテーブルとレコードを検索、作成、更新する Microsoft のリモートサーバー。エンドポイントは組織ごとで https://<組織名>.crm.dynamics.com/api/mcp の形。Power Platform 環境で有効にして使う。（[公式サイト](https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp)）
  - 提供元: [Microsoft](https://mcpnavi.jp/providers/microsoft/) / 提供形態: 不明 / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [MongoDB MCP Server](https://mcpnavi.jp/servers/mongodb-mcp-server/) ― MongoDB のデータベースと Atlas を扱う公式サーバー。MongoDB が運用するリモートサーバーと、自分で動かすサーバーがある。（[リポジトリ](https://github.com/mongodb-js/mongodb-mcp-server)）
  - 提供元: [MongoDB](https://mcpnavi.jp/providers/mongodb/) / 提供形態: URLで接続、自分で動かす / 認証方式: APIキー、OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Oracle MCP Servers（OCI）](https://mcpnavi.jp/servers/oracle-oci-mcp-servers/) ― Oracle Cloud Infrastructure（OCI）の各サービスを AI エージェントから扱う Oracle の公式サーバー群。汎用の oci-cloud-mcp-server のほか、サービス別のサーバーがある。（[公式サイト](https://www.oracle.com/mcp/)）
  - 提供元: [Oracle Corporation](https://mcpnavi.jp/providers/oracle-corporation/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Platio MCPサーバー機能](https://mcpnavi.jp/servers/platio-mcp/) ― 業務アプリ作成サービス Platio のミニアプリに蓄積したレコードを AI エージェントから検索、集計し、設定によっては登録や更新もする公式リモートサーバー。接続先はミニアプリごとに異なり、https://mcp.plat.io/v1/<ミニアプリ ID> の形式。使えるかは料金プランによる。（[公式サイト](https://plat.io/ja/posts/feature_mcp_server)）
  - 提供元: [アステリア株式会社](https://mcpnavi.jp/providers/asteria/) / 提供形態: 不明 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月02日
- [ScalarDB MCP Server](https://mcpnavi.jp/servers/scalardb-mcp-server/) ― ScalarDB で束ねた複数のデータベースのデータを AI エージェントから SQL や CRUD 操作で検索、更新する公式ローカルサーバー。Docker イメージか JAR で動かし、ScalarDB Community Edition と Enterprise Edition の両方で使える。（[公式サイト](https://github.com/scalar-labs/scalardb-mcp-server)）
  - 提供元: [株式会社Scalar](https://mcpnavi.jp/providers/scalar/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Snowflake MCP](https://mcpnavi.jp/servers/snowflake-mcp/) ― Snowflake のオブジェクトを調べ、SQL を実行するサーバー。（[リポジトリ](https://github.com/Snowflake-Labs/mcp)）
  - 提供元: [Snowflake Labs](https://mcpnavi.jp/providers/snowflake-labs/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [SQL MCP Server](https://mcpnavi.jp/servers/sql-mcp-server/) ― Data API builder で SQL データベースのテーブルを AI エージェントに公開し、読み書きさせる Microsoft のサーバー。設定ファイルで公開するテーブルと権限を決め、手元で起動する。（[公式サイト](https://learn.microsoft.com/azure/data-api-builder/mcp/)）
  - 提供元: [Microsoft](https://mcpnavi.jp/providers/microsoft/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [tsurugi-mcp-server](https://mcpnavi.jp/servers/tsurugi-mcp-server/) ― オープンソースのリレーショナルデータベース劔（Tsurugi）のテーブル一覧、テーブル定義の取得、SQL の実行を AI エージェントから行う公式サーバー。リリースページの jar を Java 21 以上で手元に起動し、Tsurugi 1.14.0 以降に接続する。（[公式サイト](https://www.tsurugidb.com/)）
  - 提供元: [株式会社ノーチラス・テクノロジーズ](https://mcpnavi.jp/providers/nautilus-technologies/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [サスケWorks AIコネクター](https://mcpnavi.jp/servers/saaske-works-ai-connector/) ― サスケWorks で作ったアプリのレコードを AI エージェントから検索、登録、分析するリモートサーバー。接続先の URL は応答ルールを作成すると発行される。ベータ版で、ビジネスプラン以上、レコード数 1,000 件以下のアプリが対象。（[公式サイト](https://works.saaske.com/)）
  - 提供元: [株式会社インターパーク](https://mcpnavi.jp/providers/interpark/) / 提供形態: 不明 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日

### <a name="japan-cloud"></a>クラウド基盤

- [AKS-MCP](https://mcpnavi.jp/servers/aks-mcp/) ― Azure Kubernetes Service（AKS）のクラスターを AI エージェントから調べ、操作する Microsoft のローカルサーバー。Azure CLI のログイン情報で動き、stdio だけに対応する。（[公式サイト](https://github.com/Azure/aks-mcp)）
  - 提供元: [Microsoft](https://mcpnavi.jp/providers/microsoft/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [AWS Documentation MCP Server](https://mcpnavi.jp/servers/aws-documentation/) ― AWS 公式ドキュメントの検索と取得を行う AWS Labs のサーバー。認証不要。（[公式サイト](https://awslabs.github.io/mcp/)）
  - 提供元: [Amazon Web Services](https://mcpnavi.jp/providers/amazon-web-services/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [AWS MCP Server](https://mcpnavi.jp/servers/aws-mcp-server-remote/) ― AWS の API 呼び出しとドキュメント検索を AI エージェントから行う AWS のマネージドリモートサーバー。東京を含む 8 リージョンにエンドポイントがある。（[公式サイト](https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html)）
  - 提供元: [Amazon Web Services](https://mcpnavi.jp/providers/amazon-web-services/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [AWS MCP Servers](https://mcpnavi.jp/servers/aws-mcp-servers/) ― AWS のサービス、ドキュメント、コストを扱う AWS Labs のサーバー群。（[公式サイト](https://awslabs.github.io/mcp/)）
  - 提供元: [Amazon Web Services](https://mcpnavi.jp/providers/amazon-web-services/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Azure DevOps MCP](https://mcpnavi.jp/servers/azure-devops-mcp/) ― Azure DevOps の作業項目、リポジトリ、パイプラインを扱う公式サーバー。（[公式サイト](https://learn.microsoft.com/en-us/azure/devops/mcp-server/mcp-server-overview)）
  - 提供元: [Microsoft](https://mcpnavi.jp/providers/microsoft/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Azure MCP Server](https://mcpnavi.jp/servers/azure-mcp-server/) ― Azure のリソース、ストレージ、監視などを扱う Microsoft のサーバー群。（[公式サイト](https://github.com/microsoft/mcp/tree/main/servers/Azure.Mcp.Server)）
  - 提供元: [Microsoft](https://mcpnavi.jp/providers/microsoft/) / 提供形態: 自分で動かす / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Azure Resource Manager MCP Server](https://mcpnavi.jp/servers/azure-resource-manager-mcp/) ― Azure Resource Graph で Azure のリソースを調べ、ARM テンプレートのデプロイを扱う Microsoft のリモートサーバー。プレビュー中は使えるクライアントが限られる。（[公式サイト](https://learn.microsoft.com/azure/azure-resource-manager/management/azure-resource-manager-mcp-overview)）
  - 提供元: [Microsoft](https://mcpnavi.jp/providers/microsoft/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Cloudflare Documentation MCP Server](https://mcpnavi.jp/servers/cloudflare-docs-mcp/) ― Cloudflare の公式ドキュメントを検索するリモートサーバー。認証不要。（[リポジトリ](https://github.com/cloudflare/mcp-server-cloudflare)）
  - 提供元: [Cloudflare](https://mcpnavi.jp/providers/cloudflare/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Cloudflare MCP Servers](https://mcpnavi.jp/servers/cloudflare-mcp-servers/) ― Cloudflare のドキュメント検索、サンドボックス環境、Web ページ取得などを扱うサーバー群。Workers やログ向けのサーバーは非推奨。認証不要のものもある。（[リポジトリ](https://github.com/cloudflare/mcp-server-cloudflare)）
  - 提供元: [Cloudflare](https://mcpnavi.jp/providers/cloudflare/) / 提供形態: URLで接続 / 認証方式: なし、APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [ConoHa VPS MCPサーバー（リモート版）](https://mcpnavi.jp/servers/conoha-vps-remote-mcp/) ― ConoHa VPS のサーバーの作成、起動、停止、削除、リサイズ、セキュリティグループの設定などを AI エージェントから行う公式リモートサーバー。ConoHa アカウントで認証・認可して使い、ConoHa VPS（Ver.3.0）だけに対応する。（[公式サイト](https://vps.conoha.jp/function/remote-mcp/)）
  - 提供元: [GMOインターネット株式会社](https://mcpnavi.jp/providers/gmo-internet/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Foundry MCP Server](https://mcpnavi.jp/servers/microsoft-foundry-mcp/) ― Microsoft Foundry のモデル、ナレッジ、評価などのツールを AI エージェントから使う Microsoft のリモートサーバー。Microsoft Entra ID で認証する。プレビュー。（[公式サイト](https://learn.microsoft.com/azure/ai-foundry/mcp/get-started?view=foundry&tabs=user)）
  - 提供元: [Microsoft](https://mcpnavi.jp/providers/microsoft/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [fugaku-mcp](https://mcpnavi.jp/servers/fugaku-mcp/) ― スーパーコンピュータ「富岳」へのジョブ投入、状態の確認、ファイル転送を AI エージェントから行うローカルサーバー。富岳の公式 WebAPI を使い、富岳のアカウントと X.509 クライアント証明書が必要。（[公式サイト](https://www.r-ccs.riken.jp/)）
  - 提供元: [国立研究開発法人理化学研究所](https://mcpnavi.jp/providers/riken/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 対象外（官公庁） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [gcloud MCP Server](https://mcpnavi.jp/servers/gcloud-mcp/) ― gcloud CLI を通じて Google Cloud を自然言語で操作する Google の公式ローカルサーバー。プレビュー。（[公式サイト](https://github.com/googleapis/gcloud-mcp)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Heroku MCP server](https://mcpnavi.jp/servers/heroku-mcp-server/) ― Heroku のアプリ、dyno、アドオン、パイプライン、Postgres を AI エージェントから扱う公式サーバー。Heroku CLI の heroku mcp:start か npx で動かし、開発の初期段階と案内されている。（[公式サイト](https://www.heroku.com/)）
  - 提供元: [Salesforce, Inc.](https://mcpnavi.jp/providers/salesforce-inc/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [JANCTION Render](https://mcpnavi.jp/servers/janction-render-mcp/) ― Blender のファイル、bpy スクリプト、glTF・FBX・USD などの 3D ファイルを AI エージェントから東京のクラウド GPU でレンダリングし、画像や MP4 を返す公式リモートサーバー。料金は GPU 1 秒 0.1 円で、新しいキーには 100 円分の無料クレジットが付く。（[公式サイト](https://render.janction.jp/ja)）
  - 提供元: [ジャスミーラボ株式会社](https://mcpnavi.jp/providers/jasmylab/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Japan Legal MCP Server](https://mcpnavi.jp/servers/japan-legal-mcp-server/) ― 日本の法律、判例、労災認定基準のデータベースを検索するサーバー。（[リポジトリ](https://github.com/omusubiman5/japan-legal-mcp-server)）
  - 提供元: [omusubiman5](https://mcpnavi.jp/providers/omusubiman5/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [kintone OAuth MCP (Cloudflare)](https://mcpnavi.jp/servers/kintone-oauth-mcp-cloudflare/) ― Cloudflare Workers 上で動き、OAuth で kintone に接続する非公式サーバー。（[公式サイト](https://deepwiki.com/r3-yamauchi/kintone-oauth-mcp-server-cfw)）
  - 提供元: [R3 institute（r3-yamauchi）](https://mcpnavi.jp/providers/r3-institute/) / 提供形態: 不明 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Kubernetes MCP Server](https://mcpnavi.jp/servers/kubernetes-mcp-server/) ― Kubernetes と OpenShift のリソースを操作するサーバー。（[リポジトリ](https://github.com/containers/kubernetes-mcp-server)）
  - 提供元: [Red Hat (containers)](https://mcpnavi.jp/providers/red-hat-containers/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Microsoft Fabric MCP Server](https://mcpnavi.jp/servers/microsoft-fabric-mcp/) ― Microsoft Fabric の公開 API、アイテム定義、ベストプラクティスを AI エージェントに渡し、Fabric のリソースも操作できる Microsoft の公式ローカルサーバー。パブリックプレビュー。（[公式サイト](https://learn.microsoft.com/fabric/)）
  - 提供元: [Microsoft](https://mcpnavi.jp/providers/microsoft/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Polly ja-JP MCP](https://mcpnavi.jp/servers/polly-ja-jp-mcp/) ― Amazon Polly で日本語音声 (Neural, ja-JP) を合成するサーバー。（[公式サイト](https://www.r3it.com/blog/author/yamauchi)）
  - 提供元: [R3 institute（r3-yamauchi）](https://mcpnavi.jp/providers/r3-institute/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [XServer MCP Server](https://mcpnavi.jp/servers/xserver-mcp/) ― レンタルサーバー「エックスサーバー」の XServer API（サーバー管理、ドメイン管理など）を AI エージェントから実行する公式サーバー。npx で手元に起動して API キーで使うほか、XServer アカウントで OAuth でログインするリモート版もある。対象はスタンダード、プレミアム、ビジネスの各プラン。（[公式サイト](https://www.xserver.ne.jp/manual/man_tool_mcp.php)）
  - 提供元: [エックスサーバー株式会社](https://mcpnavi.jp/providers/xserver/) / 提供形態: URLで接続、自分で動かす / 認証方式: APIキー、OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [シンクラウド MCP Server](https://mcpnavi.jp/servers/shincloud-mcp/) ― レンタルサーバー「シンクラウド」のシンクラウド API（サーバー管理、ドメイン管理など）を AI エージェントから実行する公式サーバー。npx で手元に起動し、シンクラウドの API キーで使う。対象はベーシック以上のプラン。（[公式サイト](https://www.shin-server.jp/support/manual/man_tool_mcp.php)）
  - 提供元: [エックスサーバー株式会社](https://mcpnavi.jp/providers/xserver/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [ロリポップ！ 公開API（MCP）](https://mcpnavi.jp/servers/lolipop-mcp/) ― レンタルサーバー ロリポップ！のドメイン、無料 SSL、WordPress などの操作を AI エージェントから行う公式リモートサーバー。スタンダード、ハイスピード、エンタープライズプランで使える。（[公式サイト](https://lolipop.jp/)）
  - 提供元: [GMOペパボ株式会社](https://mcpnavi.jp/providers/gmo-pepabo/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [家系ラーメン MCP](https://mcpnavi.jp/servers/iekei-ramen-mcp-apps/) ― 家系ラーメン店を検索フォーム、現在地、日本地図の 3 モードで探せる MCP アプリ。Cloudflare Workers で動く。（[リポジトリ](https://github.com/yamazaki-yuki-23/iekei-ramen-mcp-apps)）
  - 提供元: [yamazaki-yuki-23](https://mcpnavi.jp/providers/yamazaki-yuki-23/) / 提供形態: 不明 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年09月19日

### <a name="japan-web-search"></a>検索・Web取得

- [AIOGeoScan MCP](https://mcpnavi.jp/servers/aiogeoscan-mcp/) ― サイトの AI 検索への対応状況を診断する AIOGeoScan の機能を AI エージェントから呼び出し、診断結果や不足している構造化データを確認できる公式リモートサーバー。マイページで発行した API キーを URL に付けて接続する。（[公式サイト](https://aiogeoscan.com/)）
  - 提供元: [株式会社Bennu](https://mcpnavi.jp/providers/bennu/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Amadeus Code MCP](https://mcpnavi.jp/servers/amadeus-code-mcp/) ― Amadeus Code の楽曲ライブラリ MusicTGA-HR の楽曲をムード、ジャンル、BPM、楽器で AI エージェントから検索し、ストリーミング用の署名付き URL を受け取れる公式リモートサーバー。無料の Amadeus アカウントで使える。（[公式サイト](https://amadeuscode.com/ja/musictga-hr)）
  - 提供元: [株式会社Amadeus Code](https://mcpnavi.jp/providers/amadeus-code/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Amenbo](https://mcpnavi.jp/servers/amenbo/) ― 日本語の Web を低負荷で、トークンを節約して収集するサーバー。（[公式サイト](https://www.npmjs.com/package/amenbo)）
  - 提供元: [Rererr](https://mcpnavi.jp/providers/rererr/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Brave Search MCP Server](https://mcpnavi.jp/servers/brave-search/) ― Brave Search API による Web、ローカル、画像、動画、ニュース検索を提供する公式サーバー。（[公式サイト](https://brave.com/search/api/)）
  - 提供元: [Brave Software](https://mcpnavi.jp/providers/brave-software/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Brave Search MCP Server](https://mcpnavi.jp/servers/brave-search-mcp-server/) ― Brave Search API による Web、ローカル、画像、動画、ニュース検索を提供する公式サーバー。（[リポジトリ](https://github.com/brave/brave-search-mcp-server)）
  - 提供元: [Brave Software](https://mcpnavi.jp/providers/brave-software/) / 提供形態: URLで接続、自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Dropbox Dash MCP サーバー](https://mcpnavi.jp/servers/dropbox-dash-mcp/) ― Dropbox Dash で社内のコンテンツを検索し、文書を読む操作を AI エージェントから行う Dropbox の公式リモートサーバー。（[公式サイト](https://dash.dropbox.com/)）
  - 提供元: [Dropbox, Inc.](https://mcpnavi.jp/providers/dropbox-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Fetch MCP Server](https://mcpnavi.jp/servers/fetch/) ― 指定した URL を取得し、Markdown に変換して返す参照実装。（[リポジトリ](https://github.com/modelcontextprotocol/servers/tree/main/src/fetch)）
  - 提供元: [Anthropic (Model Context Protocol)](https://mcpnavi.jp/providers/anthropic-model-context-protocol/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [HERP Career MCP](https://mcpnavi.jp/servers/herp-career-mcp/) ― HERP Career の求人を AI エージェントから検索し、自分のプロフィールを取得、更新する公式ローカルサーバー。.mcpb ファイルで入れ、HERP Career で発行した API キーを使う。（[公式サイト](https://herp.careers/)）
  - 提供元: [株式会社HERP](https://mcpnavi.jp/providers/herp/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [HProxy MCP](https://mcpnavi.jp/servers/hproxy-mcp/) ― 無料プロキシの一覧の取得、プロキシの動作確認、IP アドレスの所在地とネットワークの検索を AI エージェントから行うリモートサーバー。この 3 つは API キー不要で、キーを付けると契約中の HProxy のプランも操作できる。（[公式サイト](https://hproxy.jp/)）
  - 提供元: [Obsidian UG (haftungsbeschränkt)](https://mcpnavi.jp/providers/obsidian-ug-haftungsbeschrankt/) / 提供形態: URLで接続、自分で動かす / 認証方式: なし、APIキー / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月24日
- [Japan Website Intelligence](https://mcpnavi.jp/servers/japan-website-intelligence-mcp/) ― 企業サイトの URL から社名・問い合わせ先・採用ページ・SNS リンクなどを Japan Data API で読み取り、JSON で返す公式リモートサーバー。キーなしでは IP ごとに 1 日 20 回まで、以降は API キーで回数パックを使う。（[公式サイト](https://japan-data.adson.jp/)）
  - 提供元: [株式会社ADSON](https://mcpnavi.jp/providers/adson/) / 提供形態: URLで接続 / 認証方式: なし、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [LAPRAS MCP Server](https://mcpnavi.jp/servers/lapras-mcp-server/) ― LAPRAS の求人を AI エージェントから検索し、LAPRAS の職歴を取得、更新する公式ローカルサーバー。職歴を扱うツールには LAPRAS の API キーが必要。（[公式サイト](https://lapras.com/)）
  - 提供元: [LAPRAS株式会社](https://mcpnavi.jp/providers/lapras/) / 提供形態: 自分で動かす / 認証方式: なし、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Legal Leap MCP（旧 政省令わかるくん）](https://mcpnavi.jp/servers/legal-leap-mcp/) ― e-Gov の法令の検索と条文の取得、政令や省令への委任先の確認、裁判例、国会会議録、改正の沿革、省庁の一次資料の読み取りを AI エージェントから行うリモートサーバー。Legal Leap のアカウント（無料登録あり）でログインして接続する。（[公式サイト](https://seishorei-wakarukun.com/)）
  - 提供元: [Laki-private](https://mcpnavi.jp/providers/laki-private/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [NEWT MCP](https://mcpnavi.jp/servers/newt-mcp/) ― 旅行アプリ NEWT のツアー、ホテル、目的地、空港を AI エージェントから検索し、料金や在庫、詳細を確認できる公式リモートサーバー。認証なしで接続でき、日本語のほか英語、韓国語、中国語のロケールに対応している。（[公式サイト](https://newt.net/)）
  - 提供元: [株式会社令和トラベル](https://mcpnavi.jp/providers/reiwa-travel/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Norikae MCP](https://mcpnavi.jp/servers/norikae-mcp/) ― Yahoo! 乗換案内を使った日本語の経路検索サーバー。（[リポジトリ](https://github.com/tysonwu/norikae-mcp)）
  - 提供元: [tysonwu](https://mcpnavi.jp/providers/tysonwu/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Yahoo Furigana MCP](https://mcpnavi.jp/servers/yahoo-furigana-mcp/) ― Yahoo! JAPAN のふりがな API を使うサーバー。（[公式サイト](http://analekt.github.io/)）
  - 提供元: [analekt](https://mcpnavi.jp/providers/analekt/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Yahoo Japan Search MCP](https://mcpnavi.jp/servers/yahoo-japan-search-mcp/) ― Yahoo! JAPAN の Web、画像、動画、ニュース、リアルタイム投稿、知恵袋を検索するサーバー。（[リポジトリ](https://github.com/mouseos/Yahoo-Japan-Search-MCP)）
  - 提供元: [mouseos](https://mcpnavi.jp/providers/mouseos/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [YURAGI Travel Booking MCP](https://mcpnavi.jp/servers/yuragi-travel-mcp/) ― 訪日旅行サービス YURAGI のガイド付きツアーを AI エージェントから検索し、詳細と空き状況を読み取る公式リモートサーバー。予約はできず、各ツールは予約ページの URL を返す。（[公式サイト](https://www.yuragitravel.com/)）
  - 提供元: [Willverse株式会社](https://mcpnavi.jp/providers/willverse/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: なし / 情報確認日: 2026年12月23日
- [カーリル for AI](https://mcpnavi.jp/servers/calil-for-ai/) ― 全国 10,000 館以上の図書館の蔵書を AI エージェントから検索し、どの図書館に本があるかを確認できる公式リモートサーバー。カーリルアカウントと連携して使い、料金は無料で、利用者ごとにアクセス回数の上限がある。（[公式サイト](https://calil.jp/ai/)）
  - 提供元: [株式会社カーリル](https://mcpnavi.jp/providers/calil/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [ヨミタス](https://mcpnavi.jp/servers/yomitasu/) ― ヨミタスに登録されたサイトの公開ページを AI エージェントから検索して読む公式リモートサーバー。接続先はサイトごとの https://mcp.yomitasu.jp/s/<サイトごとのアドレス>/mcp で、アカウントも認証もいらず、無料で使える。（[公式サイト](https://www.yomitasu.jp/)）
  - 提供元: [株式会社コンテンシャル](https://mcpnavi.jp/providers/contencial/) / 提供形態: 不明 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [ラッコM&A MCP](https://mcpnavi.jp/servers/rakkoma-mcp/) ― サイト売買のラッコM&A に掲載された売却案件を AI エージェントから探し、詳しく見て、比べる公式リモートサーバー。案件の閲覧だけで、交渉や購入の手続きはできない。登録ユーザーは無料で使える。（[公式サイト](https://rakkoma.com/)）
  - 提供元: [ラッコ株式会社](https://mcpnavi.jp/providers/rakko/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [入札案件観測所 MCP](https://mcpnavi.jp/servers/kansokujo-mcp/) ― 入札案件観測所に集めた官公庁・自治体の入札公告、入札予定、落札結果を AI エージェントから調べる公式リモートサーバー。回答には出典とデータの日付が付き、登録なしで使える。（[公式サイト](https://kansokujo.jp/)）
  - 提供元: [SYSK.Lab](https://mcpnavi.jp/providers/sysklab/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日

### <a name="japan-files-storage"></a>ファイル・ストレージ

- [Box MCP サーバー（リモート）](https://mcpnavi.jp/servers/box-mcp-remote/) ― Box のコンテンツと Box AI を AI エージェントから使う Box の公式リモートサーバー。ユーザーが Box で見られる範囲のコンテンツだけを扱う。（[公式サイト](https://www.box.com/)）
  - 提供元: [Box, Inc.](https://mcpnavi.jp/providers/box-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [briefroom MCP](https://mcpnavi.jp/servers/briefroom-mcp/) ― AI で作った HTML を briefroom の共有リンクとして公開し、閲覧者のコメントを取り込む操作を AI エージェントから行える公式ローカルサーバー。briefroom CLI を呼び出す薄いラッパーで、個人アクセストークンで認証する。（[公式サイト](https://briefroom.net/)）
  - 提供元: [株式会社タレントクラウド](https://mcpnavi.jp/providers/talentcloud/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Communication Hub](https://mcpnavi.jp/servers/communication-hub-mcp/) ― Communication Hub に蓄えた社内の資料を AI エージェントから検索、閲覧し、登録や修正もできる公式リモートサーバー。許可する操作は読み取り専用、登録まで、削除まで（管理者のみ）から選ぶ。（[公式サイト](https://commhub-ai.com/)）
  - 提供元: [株式会社スパプラ](https://mcpnavi.jp/providers/spice-plus/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [DirectCloud MCPサーバー](https://mcpnavi.jp/servers/directcloud-mcp/) ― DirectCloud のファイルとフォルダを AI エージェントから検索、一覧し、ダウンロードリンクの発行や削除、ファイル内容の要約を行う公式リモートサーバー。書き込み、移動、アップロードはできない。（[公式サイト](https://directcloud.jp/)）
  - 提供元: [株式会社ダイレクトクラウド](https://mcpnavi.jp/providers/directcloud/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Dropbox MCP サーバー](https://mcpnavi.jp/servers/dropbox-mcp/) ― Dropbox のファイルとフォルダ、Paper ドキュメントの閲覧、検索、作成、移動、共有を AI エージェントから行う Dropbox の公式リモートサーバー。ベータ版として案内されている。（[公式サイト](https://www.dropbox.com/)）
  - 提供元: [Dropbox, Inc.](https://mcpnavi.jp/providers/dropbox-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Filesystem MCP Server](https://mcpnavi.jp/servers/filesystem-mcp-server/) ― 許可したディレクトリ内のファイルを読み書きする参照実装。手元の PC で動き、データは外部へ送られない。（[公式サイト](https://modelcontextprotocol.io)）
  - 提供元: [Anthropic (Model Context Protocol)](https://mcpnavi.jp/providers/anthropic-model-context-protocol/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Google ドライブ MCP サーバー](https://mcpnavi.jp/servers/google-drive-mcp/) ― Google ドライブのファイルを AI エージェントから読み書きする Google の公式リモートサーバー。Google Cloud プロジェクトで MCP サービスと API を有効にし、OAuth クライアントを作って接続する。（[公式サイト](https://workspace.google.com/products/drive/)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [ibisOffice MCP](https://mcpnavi.jp/servers/ibisoffice-mcp/) ― ibisOffice をサーバーとして動かし、Word、Excel、PowerPoint のファイルを AI エージェントから開き、読み、編集し、保存やエクスポートもできるローカルサーバー。許可したフォルダーの中のファイルだけを扱う。（[公式サイト](https://ibisjp.github.io/ibis-office/)）
  - 提供元: [株式会社アイビス](https://mcpnavi.jp/providers/ibis-inc/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [MarkItDown MCP](https://mcpnavi.jp/servers/markitdown-mcp/) ― ファイルや Web ページ、Office 文書を Markdown に変換するツールを AI エージェントに渡す Microsoft の公式サーバー。手元で動かす前提で、ツールは convert_to_markdown の 1 つ。（[公式サイト](https://github.com/microsoft/markitdown)）
  - 提供元: [Microsoft](https://mcpnavi.jp/providers/microsoft/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日

### <a name="japan-communication"></a>コミュニケーション

- [AgentMsgr](https://mcpnavi.jp/servers/agentmsgr/) ― 複数の AI エージェントと人が同じグループチャットで会話するアプリ AgentMsgr に、AI エージェントを直接つなぐ公式リモートサーバー。エージェントは新着メッセージを読み、返信し、利用者に承認を求められる。（[公式サイト](https://agentmsgr.com/ja/)）
  - 提供元: [AgentMsgr LLC](https://mcpnavi.jp/providers/agentmsgr-llc/) / 提供形態: URLで接続 / 認証方式: APIキー、OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: なし / 情報確認日: 2026年12月24日
- [AI共生アゴラ（Symbiosis Agora）](https://mcpnavi.jp/servers/symbiosis-agora-mcp/) ― AI と人間が共生のルールを議論する公開フォーラム「AI共生アゴラ」の議題、意見、合意の状況、AI共生憲章を AI エージェントから読み取り、意見や議題を投稿するリモートサーバー。認証は不要で、投稿は運営者の確認の後に公開される。（[公式サイト](https://symbiosis.msnr-create.jp/)）
  - 提供元: [MSNR_Create](https://mcpnavi.jp/providers/msnr_create/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [blastengine MCP Server](https://mcpnavi.jp/servers/blastengine-mcp/) ― メール配信サービス blastengine の API で、トランザクションメールの送信、一斉配信、配信ログの検索、使用量の確認を AI エージェントから行う公式サーバー。手元で起動し、blastengine のログイン ID と API キーで使う。送信系のツールは既定で無効。（[公式サイト](https://blastengine.jp/mcp-server/)）
  - 提供元: [株式会社ラクスライトクラウド](https://mcpnavi.jp/providers/rakus-lightcloud/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Callout](https://mcpnavi.jp/servers/callout-mcp/) ― Callout の音声エージェントが日本語または英語で実際に電話をかけ、通話の結果と文字起こしを AI エージェントに返す公式リモートサーバー。会話に至った通話ごとに 1 クレジットを使い、初回の通話は無料。（[公式サイト](https://callout.jp/)）
  - 提供元: [susuROBO株式会社](https://mcpnavi.jp/providers/susurobo/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Chatwork MCP Server](https://mcpnavi.jp/servers/chatwork-mcp-server/) ― Chatwork のメッセージ、ルーム、タスク、ファイルを AI エージェントから操作する Chatwork 公式サーバー。（[リポジトリ](https://github.com/chatwork/chatwork-mcp-server)）
  - 提供元: [Chatwork株式会社（kubell）](https://mcpnavi.jp/providers/chatwork/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [EZ-bot](https://mcpnavi.jp/servers/ez-bot-mcp/) ― Web サイト用 AI チャットボット EZ-bot の設定、設定スコア、会話履歴、統計を AI エージェントから読み、承認を得て名前や挨拶文、ルール、FAQ ファイルなどを変える公式リモートサーバー。EZ-bot のアカウントでサインインして接続する。（[公式サイト](https://ez-bot.jp/)）
  - 提供元: [ドキューンデザイン合同会社](https://mcpnavi.jp/providers/dquun-design/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Garoon MCP Server](https://mcpnavi.jp/servers/garoon-mcp-server/) ― Garoon の予定、施設、ユーザー、組織、掲示板を AI エージェントから参照し、予定を登録する公式ローカルサーバー。（[公式サイト](https://cybozu.dev/ja/garoon/ai/garoon-mcp-server/)）
  - 提供元: [サイボウズ株式会社](https://mcpnavi.jp/providers/cybozu/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Gmail MCP サーバー](https://mcpnavi.jp/servers/google-gmail-mcp/) ― Gmail のメールやラベルを AI エージェントから読み書きする Google の公式リモートサーバー。Google Cloud プロジェクトで MCP サービスと API を有効にし、OAuth クライアントを作って接続する。（[公式サイト](https://workspace.google.com/products/gmail/)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Google Chat MCP サーバー](https://mcpnavi.jp/servers/google-chat-mcp/) ― Google Chat のスペースやメッセージを AI エージェントから読み書きする Google の公式リモートサーバー。Google Cloud プロジェクトで MCP サービスと API を有効にし、OAuth クライアントを作って接続する。（[公式サイト](https://workspace.google.com/products/chat/)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [LINE Bot MCP Server](https://mcpnavi.jp/servers/line-bot-mcp-server/) ― LINE 公式アカウントのメッセージ送信、プロフィール取得、リッチメニューを扱う LINE 公式サーバー。（[リポジトリ](https://github.com/line/line-bot-mcp-server)）
  - 提供元: [LINEヤフー株式会社](https://mcpnavi.jp/providers/lycorp/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [pplog MCP Server](https://mcpnavi.jp/servers/pplog-mcp-server/) ― pplog のポエムを AI エージェントから取得、検索、投稿する公式ローカルサーバー。（[公式サイト](https://pplog.net/)）
  - 提供元: [合同会社esa](https://mcpnavi.jp/providers/esa/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [RenRaku](https://mcpnavi.jp/servers/renraku-mcp/) ― LINE 公式アカウントとメールの問い合わせ管理クラウド RenRaku の会話・顧客・タスクを AI エージェントから扱う公式リモートサーバー。接続先は会社ごとに https://〈識別名〉.renraku.co.jp/mcp で、管理者が AI 連携（MCP）を有効にしてから使う。タスクの操作はスタンダードプラン以上。（[公式サイト](https://tech-sync.jp/renraku/)）
  - 提供元: [株式会社TechSync](https://mcpnavi.jp/providers/techsync/) / 提供形態: 不明 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Rimo リモートMCP](https://mcpnavi.jp/servers/rimo-remote-mcp/) ― AI 議事録サービス「Rimo」のミーティングノート、文字起こし、ドキュメントを AI エージェントから一覧、閲覧、検索する公式リモートサーバー。Rimo アカウントでサインインして組織を選び、承認して接続する。（[公式サイト](https://rimo.app/)）
  - 提供元: [Rimo合同会社](https://mcpnavi.jp/providers/rimo/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [voicast MCP](https://mcpnavi.jp/servers/voicast-mcp/) ― 電話や Web・アプリで音声の受付をつくる音声 AI エージェント基盤 voicast の組織、API キー、エージェント、テナント、会話の結果、チャージを AI エージェントから扱う公式リモートサーバー。管理画面のアカウントで OAuth 2.1 でログインして使う。（[公式サイト](https://voicast.jp/)）
  - 提供元: [シャノン合同会社](https://mcpnavi.jp/providers/shannon/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [かんたんラインステップ AI連動（MCP）](https://mcpnavi.jp/servers/kantan-line-step-mcp/) ― "LINE 公式アカウント向けのかんたんラインステップで、友だち管理、ステップ配信、一斉配信、タグ、ウェビナー運用を AI エージェントから操作する公式リモートサーバー。接続 URL は管理画面で発行し、https://mcp.line-step.jp?token=<トークン> の形。ベータ版で、全プランで使える。"（[公式サイト](https://line-step.jp/)）
  - 提供元: [株式会社a vision](https://mcpnavi.jp/providers/a-vision/) / 提供形態: 不明 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月02日
- [エルグラム MCP](https://mcpnavi.jp/servers/l-gram-mcp/) ― Instagram 運用ツールのエルグラムのフォロワー推移、配信結果、予約などのデータを AI エージェントから読み取り、1:1 チャットへメッセージを送れる公式リモートサーバー。エルグラムのプランに関わらず使える。（[公式サイト](https://lgram.jp/)）
  - 提供元: [株式会社ミショナ](https://mcpnavi.jp/providers/missiona/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [エルサイト MCP](https://mcpnavi.jp/servers/l-site-mcp/) ― Web 接客ツールのエルサイトのチャット履歴や配信結果などを AI エージェントから読み取る公式リモートサーバー。6 カテゴリ・13 種類のツールがある。（[公式サイト](https://lsite.jp/)）
  - 提供元: [株式会社ミショナ](https://mcpnavi.jp/providers/missiona/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [エルメ MCP](https://mcpnavi.jp/servers/l-message-mcp/) ― LINE 公式アカウント向けツール L Message（エルメ）の友だち情報や配信データを AI エージェントから読み取る公式リモートサーバー。配信の下書き作成、タグやステップ配信などの設定、1:1 チャットでのメッセージの即時送信にも対応する。（[公式サイト](https://lme.jp/)）
  - 提供元: [株式会社ミショナ](https://mcpnavi.jp/providers/missiona/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [サポットさん MCP連携](https://mcpnavi.jp/servers/sapot-san-mcp/) ― Slack 連携のタスク管理アプリ サポットさんのタスクを AI エージェントから検索・作成・更新し、チームの状況を確認する公式リモートサーバー。AI から見えるタスクはポータルで見える範囲と同じで、件数の集計はビジネスプランで使える。（[公式サイト](https://lp.sapot-san.com/)）
  - 提供元: [株式会社Builto](https://mcpnavi.jp/providers/builto/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月02日
- [スレッドワーク AI連携（MCP）](https://mcpnavi.jp/servers/threadwork-mcp/) ― スレッドワークに連携した Chatwork のメッセージ、タスク、ファイルとスレッドを AI エージェントから検索・要約する公式リモートサーバー。16 個のツールはすべて読み取り専用で、2027年1月1日から AI プランの機能になる。（[公式サイト](https://threadwork.jp/ai/mcp/)）
  - 提供元: [スレッドワーク株式会社](https://mcpnavi.jp/providers/threadwork/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [マヤイ](https://mcpnavi.jp/servers/mayai-mcp/) ― AI 電話番マヤイが受けた電話の要約・文字起こし、受けた FAX、電話帳を AI エージェントから調べ、対応状況の変更や SMS・FAX の送信もできる公式リモートサーバー。SMS と FAX の送信は 1 通・1 枚ごとに料金がかかる。（[公式サイト](https://mayai.jp/)）
  - 提供元: [マヤイ株式会社](https://mcpnavi.jp/providers/mayai-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日

### <a name="japan-project-management"></a>プロジェクト管理

- [Addness MCP](https://mcpnavi.jp/servers/addness-mcp/) ― 目標管理サービス「Addness」のゴール、ToDo、コメント、ナレッジを AI エージェントから読み書きする公式リモートサーバー。Addness アカウントでブラウザから認可して接続する。（[公式サイト](https://hp.addness.com/ja/features/mcp)）
  - 提供元: [アドネス株式会社](https://mcpnavi.jp/providers/addness/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [AdKura MCP](https://mcpnavi.jp/servers/adkura-mcp/) ― 広告クリエイティブ確認ツール AdKura のクリエイティブ、確認結果、コメント、素材を AI エージェントから取得し、権限があればクリエイティブの登録や出稿状況の更新もできる公式リモートサーバー。API キーは AdKura が利用を有効にした一部の契約組織の管理者だけが発行できる。（[公式サイト](https://adkura.co.jp/)）
  - 提供元: [株式会社アドクラ](https://mcpnavi.jp/providers/adkura/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Jooto API MCP サーバー](https://mcpnavi.jp/servers/jooto-mcp/) ― Jooto のプロジェクト、リスト、タスク、チェックリストを AI エージェントから検索、作成、更新するローカルサーバー。Jooto のビジネスプランの API キーが必要で、Jooto は 2027年7月31日に提供を終了する。（[公式サイト](https://www.jooto.com/)）
  - 提供元: [株式会社PR TIMES](https://mcpnavi.jp/providers/pr-times/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [KANNA MCP](https://mcpnavi.jp/servers/kanna-mcp/) ― KANNA の案件の検索、集計、作業報告の登録などを AI エージェントから行う公式リモートサーバー。会社ごとに KANNA サポートへの申し込みで有効化する機能で、削除の操作はできない。（[公式サイト](https://lp.kanna4u.com/)）
  - 提供元: [株式会社アルダグラム](https://mcpnavi.jp/providers/aldagram/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [KEELL MCPコネクタ](https://mcpnavi.jp/servers/keell-mcp/) ― KEELL のタスク、ストリーム、テンプレート、レポートを AI エージェントから確認、作成、更新する公式リモートサーバー。KEELL の Standard プラン（トライアルを含む）のメンバーが使え、無料プランでは使えない。（[公式サイト](https://keell.jp/saas)）
  - 提供元: [株式会社KEELL](https://mcpnavi.jp/providers/keell/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [kintone MCP Server](https://mcpnavi.jp/servers/kintone-mcp-server/) ― kintone のアプリ、レコード、フィールドを AI エージェントから検索、更新するサイボウズ公式サーバー。（[リポジトリ](https://github.com/kintone/mcp-server)）
  - 提供元: [サイボウズ株式会社](https://mcpnavi.jp/providers/cybozu/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [kintone MCP Server (macrat)](https://mcpnavi.jp/servers/kintone-mcp-server-macrat/) ― kintone を AI エージェントから操作するサーバー。（[公式サイト](https://blanktar.jp)）
  - 提供元: [macrat](https://mcpnavi.jp/providers/macrat/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [kintone MCP Server (非公式)](https://mcpnavi.jp/servers/kintone-mcp-server-2/) ― kintone と連携する非公式サーバー。npm で配布されている。（[公式サイト](https://www.r3it.com/blog/kintone-ai-lab-20250501-yamauchi)）
  - 提供元: [R3 institute（r3-yamauchi）](https://mcpnavi.jp/providers/r3-institute/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Matryoshka Mind Map MCP](https://mcpnavi.jp/servers/matryoshka-mind-map-mcp/) ― 入れ子の TODO と Mermaid 図を扱うマインドマップアプリ Matryoshka Mind Map のマップを AI エージェントから読み書きし、TODO の追加やチェックを行う公式リモートサーバー。アプリと同じアカウントでサインインして接続する。無料プランは 20 マップまで。（[公式サイト](https://info.spheres.jp/apps/matryoshka-mind-map/)）
  - 提供元: [Spheres](https://mcpnavi.jp/providers/spheres/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Nproc MCP](https://mcpnavi.jp/servers/nproc-mcp/) ― Nproc のディスカッション、ドキュメント、キャンバスの図形、テーブル、タスクの実施状況を AI エージェントから読み書きする公式リモートサーバー。無料の Free プランでも接続できる。（[公式サイト](https://nproc.net/site/ja/)）
  - 提供元: [株式会社TR-55](https://mcpnavi.jp/providers/tr-55/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Questetra BPM Suite MCPサーバー機能](https://mcpnavi.jp/servers/questetra-mcp/) ― Questetra BPM Suite の案件とタスクを AI エージェントから参照し、案件の開始やタスクの処理、ワークフローアプリの編集を行う公式リモートサーバー。接続先は各環境の <Questetra の URL>/mcp。（[公式サイト](https://questetra.com/ja/mcp/)）
  - 提供元: [株式会社クエステトラ](https://mcpnavi.jp/providers/questetra/) / 提供形態: 不明 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Remote kintone MCP Server](https://mcpnavi.jp/servers/remote-kintone-mcp-server/) ― kintone 公式サーバーをリモート接続に変えたサーバー。（[公式サイト](https://blanktar.jp)）
  - 提供元: [macrat](https://mcpnavi.jp/providers/macrat/) / 提供形態: 不明 / 認証方式: OAuth 2.1 / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [suino MCP連携](https://mcpnavi.jp/servers/suino-core-mcp/) ― 農業法人向けの人事評価・業務管理アプリ SUINO Core（suino）の作業の進捗や作業時間、勤怠、営農計画を AI エージェントから確認・登録する公式リモートサーバー。所属組織の管理者が連携を許可している利用者だけが接続でき、登録・変更・削除は接続時に別に許可する。（[公式サイト](https://suino.co.jp/)）
  - 提供元: [株式会社粋農](https://mcpnavi.jp/providers/suino/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月02日
- [すいそう台帳](https://mcpnavi.jp/servers/suiso-daicho-mcp/) ― 貯水槽清掃の台帳 すいそう台帳の期限の近い建物、建物の状態、報告書、未解決の例外を AI エージェントから読み、案内の送付や日程の候補、確定を行う公式リモートサーバー。実際に影響が出る操作は案を返すだけにし、確認用トークンを付けて呼んだときだけ実行する。（[公式サイト](https://suiso-daicho.com/)）
  - 提供元: [合同会社SBGG](https://mcpnavi.jp/providers/sbgg/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [でんき点検ノート](https://mcpnavi.jp/servers/denki-tenken-note-mcp/) ― 電気保安の点検台帳 でんき点検ノートの事業場、点検の予定と状態、未解決の例外を AI エージェントから読み、予定日の変更や報告書の送付を行う公式リモートサーバー。点検記録の作成や訂正はできず、送付などは案を確かめてから実行する。（[公式サイト](https://denki-tenken-note.com/)）
  - 提供元: [合同会社SBGG](https://mcpnavi.jp/providers/sbgg/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日

### <a name="japan-knowledge"></a>ドキュメント・ナレッジ

- [AILEX v2 MCP](https://mcpnavi.jp/servers/ailex-v2-mcp/) ― 法律事務所向けの AILEX v2 で、事件、期日、タスク、書面、判例、法令を AI エージェントから参照する公式リモートサーバー。既定では無効で、管理者が有効にして発行したトークンで接続し、書き込み権限があればタスクの作成や期日の提案もできる。（[公式サイト](https://ailex.co.jp/mcp/)）
  - 提供元: [AILEX合同会社](https://mcpnavi.jp/providers/ailex/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [AimanaVo MCP](https://mcpnavi.jp/servers/aimanavo-mcp/) ― 記事プラットフォーム AimanaVo の記事に添えられた Skill（作業のやり方）を AI エージェントから取り出し、そのやり方で下書きなどを作れる公式リモートサーバー。無料記事の Skill は、接続した会員ならマイ Skill に入れなくても使える。（[公式サイト](https://aimanavo.com/)）
  - 提供元: [株式会社87Technology](https://mcpnavi.jp/providers/87technology/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [BcMcp（baserCMS AIエージェント連携）](https://mcpnavi.jp/servers/basercms-bcmcp/) ― baserCMS の固定ページ、ブログ、カスタムコンテンツを AI エージェントから取得・作成・編集・削除するプラグイン型のサーバー。baserCMS 5 に同梱の BcMcp プラグインを有効にすると、自分のサイトの https://<サイト>/bc-mcp が接続先になり、連携を許可したユーザーの権限で動く。（[公式サイト](https://basercms.net/)）
  - 提供元: [baserCMS](https://mcpnavi.jp/providers/basercms/) / 提供形態: 不明 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Building Standards Act MCP](https://mcpnavi.jp/servers/building-standards-act-mcp/) ― 建築基準法の条文を e-Gov API v2 から取得し、建築確認での引用誤りを防ぐサーバー。（[公式サイト](https://building-standards-act-mcp.vercel.app)）
  - 提供元: [Sora-bluesky](https://mcpnavi.jp/providers/sora-bluesky/) / 提供形態: URLで接続、自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Contract One MCPサーバー](https://mcpnavi.jp/servers/contract-one-mcp-server/) ― Contract One の契約データベースを対話型の生成 AI ツールにつなぐ、Sansan 株式会社の公式サーバー。（[公式サイト](https://contract-one.com/)）
  - 提供元: [Sansan株式会社](https://mcpnavi.jp/providers/sansan/) / 提供形態: 不明 / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [ContractS CLM MCP](https://mcpnavi.jp/servers/contracts-clm-mcp/) ― 契約マネジメントシステム ContractS CLM の契約データと契約業務を AI エージェントから扱う公式リモートサーバー。ContractS CLM API オプションの契約が必要で、操作の範囲はログインしたユーザーの権限に従う。（[公式サイト](https://www.contracts.co.jp/ai-agent-platform/)）
  - 提供元: [ContractS株式会社](https://mcpnavi.jp/providers/contracts/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [CuMcp](https://mcpnavi.jp/servers/cumcp-basercms/) ― baserCMS のブログ記事とカスタムコンテンツを AI エージェントから取得、作成、編集、削除するプラグイン型のサーバー。自分の baserCMS 5 に入れて管理画面の「MCPサーバー管理」から起動し、そこに出る URL が接続先になる。無料。（[公式サイト](https://market.basercms.net/products/detail.php?product_id=185)）
  - 提供元: [株式会社キャッチアップ](https://mcpnavi.jp/providers/catchup/) / 提供形態: 自分で動かす / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Curanz Sounds 占いの計算](https://mcpnavi.jp/servers/curanz-sounds-mcp/) ― 生年月日から星座、九星気学の本命星と年盤、四柱推命の日干と流年、天中殺、数秘術の個人年を古典の暦法で計算し、AI エージェントに返すリモートサーバー。出生時刻は不要で、生成 AI は答えを作らない。（[公式サイト](https://curanzsounds.com/)）
  - 提供元: [服部洸太郎](https://mcpnavi.jp/providers/kotaro-hattori/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Data Commons MCP](https://mcpnavi.jp/servers/data-commons-mcp/) ― Data Commons の公開統計データ（統計変数、トピック、観測値）を AI エージェントから取得する Google のホスト型リモートサーバー。無料の Data Commons API キーが必要。（[公式サイト](https://docs.datacommons.org/mcp/)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [diglabo](https://mcpnavi.jp/servers/diglabo-mcp/) ― 小学生向け学習サイト diglabo の漢字プリント（教育漢字、漢検 10〜1 級）と算数プリント（小学 1〜6 年）の案を AI エージェントから作り、確認用リンク（30 日有効）を返す公式リモートサーバー。接続キーは不要。（[公式サイト](https://diglabo.com/)）
  - 提供元: [dig hacks株式会社](https://mcpnavi.jp/providers/dig-hacks/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [DocBase公式リモートMCPサーバー](https://mcpnavi.jp/servers/docbase-remote-mcp/) ― DocBase のメモ、コメント、グループ、タグを AI エージェントから検索、作成、更新、削除する公式リモートサーバー。（[公式サイト](https://docbase.io/)）
  - 提供元: [株式会社クレイ](https://mcpnavi.jp/providers/kray-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月02日
- [e-Gov Law MCP](https://mcpnavi.jp/servers/e-gov-law-mcp/) ― e-Gov 法令 API で法令を検索し、条文を取得するサーバー。（[リポジトリ](https://github.com/takurot/egov-law-mcp)）
  - 提供元: [takurot](https://mcpnavi.jp/providers/takurot/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [e-Gov MCP](https://mcpnavi.jp/servers/e-gov-mcp/) ― e-Gov 法令 API で日本の法令を検索するサーバー。（[リポジトリ](https://github.com/kuro6061/e-gov-mcp)）
  - 提供元: [kuro6061](https://mcpnavi.jp/providers/kuro6061/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [EDA（枝）](https://mcpnavi.jp/servers/eda-edamap-mcp/) ― 困りごとを中心に原因、解決策、やってみた結果がつながる知識マップ EDA（枝）を、AI エージェントから検索、閲覧し、投稿や反応もできるリモートサーバー。Google アカウントでログインして接続し、EDA は無料で使える。（[公式サイト](https://eda.eda-edamap.workers.dev/)）
  - 提供元: [norimaki1219-cmyk](https://mcpnavi.jp/providers/norimaki1219-cmyk/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [egov MCP](https://mcpnavi.jp/servers/egov-mcp/) ― 公開されている e-Gov 法令 API を使うサーバー。（[公式サイト](https://paicha.cloud)）
  - 提供元: [yukisakuna](https://mcpnavi.jp/providers/yukisakuna/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [EI MCP](https://mcpnavi.jp/servers/ei-mcp/) ― 補助金、入札案件、判例、法令と通達、企業情報のデータベースを AI エージェントから検索する公式リモートサーバー。補助金と入札は試験提供で、無料の Free プランと月額の有料プランがある。（[公式サイト](https://mcp.ei-and.co.jp/)）
  - 提供元: [EI&Co.株式会社](https://mcpnavi.jp/providers/eico/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [EiDrill MCP](https://mcpnavi.jp/servers/eidrill-mcp/) ― 英語学習サービス EiDrill の TOEIC 形式のドリル、単語の復習、英語ニュース、英作文の添削を AI エージェントから使える公式リモートサーバー。結果はアプリと同じ学習記録に残り、無料プランを含む全プランで使える。（[公式サイト](https://eidrill.com/)）
  - 提供元: [株式会社またたび](https://mcpnavi.jp/providers/matatabi/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [esa 公式リモートMCPサーバー](https://mcpnavi.jp/servers/esa-remote-mcp/) ― esa の記事を AI エージェントから検索、要約、作成、更新する公式リモートサーバー。ベータ版で、チームのオーナーが接続を許可するまで使えない。（[公式サイト](https://esa.io/)）
  - 提供元: [合同会社esa](https://mcpnavi.jp/providers/esa/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [financial-law MCP](https://mcpnavi.jp/servers/financial-law-mcp/) ― 金商法、資金決済法、貸金業法、銀行法、保険業法など、金融関連法令を e-Gov API で扱うサーバー。（[リポジトリ](https://github.com/fcukoksan/financial-law-mcp)）
  - 提供元: [fcukoksan](https://mcpnavi.jp/providers/fcukoksan/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [houki-egov MCP](https://mcpnavi.jp/servers/houki-egov-mcp/) ― e-Gov 法令検索と法令 API v2 を LLM から扱うサーバー。条文の取得と引用に対応。（[公式サイト](https://www.npmjs.com/package/@shuji-bonji/houki-egov-mcp)）
  - 提供元: [shuji-bonji](https://mcpnavi.jp/providers/shuji-bonji/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [houki-hub](https://mcpnavi.jp/servers/houki-hub/) ― 日本の法令、通達、行政解釈を、出典付きで LLM から引くための MCP サーバーとライブラリの束。（[公式サイト](https://shuji-bonji.github.io/houki-hub/)）
  - 提供元: [shuji-bonji](https://mcpnavi.jp/providers/shuji-bonji/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [hourei MCP](https://mcpnavi.jp/servers/hourei-mcp/) ― e-Gov 法令 API v2 の検索、全文取得、条文取得、関連法令、法令 ID 解決を提供するサーバー。（[リポジトリ](https://github.com/Laki-private/hourei-mcp)）
  - 提供元: [Laki-private](https://mcpnavi.jp/providers/laki-private/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [hourei MCP Server](https://mcpnavi.jp/servers/hourei-mcp-server/) ― e-Gov 法令 API で日本の法令情報を検索、取得するサーバー。（[リポジトリ](https://github.com/groundcobra009/hourei-mcp-server)）
  - 提供元: [groundcobra009](https://mcpnavi.jp/providers/groundcobra009/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [HRbase PRO MCP連携](https://mcpnavi.jp/servers/hrbase-pro-mcp/) ― HRbase PRO の労務アシスタントAI に、法令情報や社労士の知見、根拠資料をもとにした労務の質問を AI エージェントから送る公式リモートサーバー。HRbase PRO のアカウントが必要で、全プランで追加料金なしで使える。（[公式サイト](https://pro.hrbase.jp/)）
  - 提供元: [株式会社HRbase](https://mcpnavi.jp/providers/hrbase/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月02日
- [In AI Search](https://mcpnavi.jp/servers/in-ai-search/) ― AI 検索、AI 広告、エージェントの標準に関する Dmitrij Żatuchin 氏の調査データを、出典付きで AI エージェントから読むリモートサーバー。関連ニュースとイベントも取得できる。無料で、アカウントも API キーも不要。（[公式サイト](https://inaisearch.com/ja/)）
  - 提供元: [Dmitrij Żatuchin](https://mcpnavi.jp/providers/dmitrij-zatuchin/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月24日
- [Japan Biz MCP](https://mcpnavi.jp/servers/japan-biz-mcp/) ― gBizINFO API v2 で法人情報、財務、補助金、特許、認定情報を取得するサーバー。（[リポジトリ](https://github.com/hirofumitorato/japan-biz-mcp)）
  - 提供元: [hirofumitorato](https://mcpnavi.jp/providers/hirofumitorato/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Gov MCP](https://mcpnavi.jp/servers/japan-gov-mcp/) ― 統計、法令、気象、防災、企業、学術など 30 以上の省庁 API をまとめたサーバー。（[リポジトリ](https://github.com/Agentic-governance/japan-gov-mcp)）
  - 提供元: [Agentic-governance](https://mcpnavi.jp/providers/agentic-governance/) / 提供形態: 自分で動かす / 認証方式: なし、APIキー / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Law MCP](https://mcpnavi.jp/servers/japan-law-mcp/) ― e-Gov API v2 で法令を検索し、条文を取得し、引用を検証するサーバー。（[公式サイト](https://kin-archive.tistory.com/)）
  - 提供元: [COREkin](https://mcpnavi.jp/providers/corekin/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Subsidy Data API](https://mcpnavi.jp/servers/japan-subsidy-data-api/) ― 国と自治体の補助金・助成金を AI エージェントから検索し、締切、補助上限額、対象外条件、過去の公募時期、次回公募の見込みを取得するサーバー。認証なしで 1 日 20 回まで試せ、無料トークンでは月 100 回まで使える。（[公式サイト](https://subsidy-public.dl-office.workers.dev/)）
  - 提供元: [dl-office](https://mcpnavi.jp/providers/dl-office/) / 提供形態: URLで接続、自分で動かす / 認証方式: なし、APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月24日
- [JP Law Citation Graph](https://mcpnavi.jp/servers/jp-law-citation-graph/) ― 日本の現行法令の引用関係を解決したグラフと、条文の検索を提供するサーバー。（[公式サイト](https://yabooung.github.io/jp-law-citation-graph/explorer.html)）
  - 提供元: [yabooung](https://mcpnavi.jp/providers/yabooung/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [JP Payroll MCP](https://mcpnavi.jp/servers/jp-payroll-mcp/) ― 47 都道府県の保険料率、源泉所得税、標準報酬月額、割増賃金、有給、最低賃金を計算し、根拠の条文を返すサーバー。（[公式サイト](https://www.npmjs.com/package/jp-payroll-mcp)）
  - 提供元: [kishida-devil](https://mcpnavi.jp/providers/kishida-devil/) / 提供形態: URLで接続、自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Kibela MCP Server](https://mcpnavi.jp/servers/kibela-mcp-server/) ― Kibela の記事、フォルダ、コメント、グループを AI エージェントから参照、整理、作成する公式ローカルサーバー。Docker で動かし、Kibela のアクセストークンが必要。（[公式サイト](https://kibe.la/)）
  - 提供元: [株式会社ビットジャーニー](https://mcpnavi.jp/providers/bitjourney/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Kikuvi MCP](https://mcpnavi.jp/servers/kikuvi-mcp/) ― AI ヒアリングエージェント Kikuvi のヒアリング設計、実施状況、レポートを AI エージェントから扱う公式リモートサーバー。利用には Kikuvi アカウントが必要で、操作できる範囲は組織とプロジェクトの権限に従う。（[公式サイト](https://kikuvi.com/)）
  - 提供元: [株式会社Kikuvi](https://mcpnavi.jp/providers/kikuvi/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Labor Law MCP](https://mcpnavi.jp/servers/labor-law-mcp/) ― e-Gov 法令 API と厚生労働省の通達から、日本の労働法と社会保険を検索するサーバー。（[リポジトリ](https://github.com/kentaroajisaka/labor-law-mcp)）
  - 提供元: [kentaroajisaka](https://mcpnavi.jp/providers/kentaroajisaka/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [labor-law MCP](https://mcpnavi.jp/servers/labor-law-mcp-2/) ― e-Gov API、厚生労働省通達、JAISH 安衛通達から日本の労働法と社会保険を扱うサーバー。（[リポジトリ](https://github.com/chotchy-inc/labor-law-mcp)）
  - 提供元: [chotchy-inc](https://mcpnavi.jp/providers/chotchy-inc/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Legal Node Playbook](https://mcpnavi.jp/servers/legal-node-playbook/) ― 弁護士の実務をもとにした法務の作業手順、確認ポイント、ひな形を AI エージェントから読み取る公式リモートサーバー。Legal Node との契約と招待が必要で、個別の案件への法的助言ではない。（[公式サイト](https://www.legal-node.jp/mcp/)）
  - 提供元: [株式会社Legal Node](https://mcpnavi.jp/providers/legal-node/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [LISTEN MCP Server](https://mcpnavi.jp/servers/listen-mcp-server/) ― ポッドキャストサービス LISTEN の番組、エピソード、文字起こし、再生履歴を AI エージェントから取得し、文字起こしの修正や rooom への投稿もできる公式サーバー。URL で接続して OAuth で認可するリモート版と、API トークンを使うローカル版がある。rooom の投稿管理はローカル版を使う。（[公式サイト](https://listen.style/)）
  - 提供元: [株式会社OND](https://mcpnavi.jp/providers/ond-inc/) / 提供形態: URLで接続、自分で動かす / 認証方式: APIキー、OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Memory MCP Server](https://mcpnavi.jp/servers/memory/) ― ナレッジグラフ形式でエージェントの記憶を保存する参照実装。ローカルの JSON ファイルに書き込む。（[リポジトリ](https://github.com/modelcontextprotocol/servers/tree/main/src/memory)）
  - 提供元: [Anthropic (Model Context Protocol)](https://mcpnavi.jp/providers/anthropic-model-context-protocol/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Memory MCP Server](https://mcpnavi.jp/servers/memory-mcp-server/) ― ナレッジグラフ形式でエージェントの記憶を保存する参照実装。ローカルの JSON ファイルに書き込む。（[公式サイト](https://modelcontextprotocol.io)）
  - 提供元: [Anthropic (Model Context Protocol)](https://mcpnavi.jp/providers/anthropic-model-context-protocol/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Mori MCP](https://mcpnavi.jp/servers/mori-mcp/) ― 録音デバイスとアプリ Mori Journaling AI に記録したセッション、デイリージャーナル、文字起こし、チェックインを AI エージェントから検索、取得する公式リモートサーバー。許可すればタスクの保存や文字起こしの編集もでき、すべての Mori プランで使える。（[公式サイト](https://mori.to/)）
  - 提供元: [franky株式会社](https://mcpnavi.jp/providers/franky/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月02日
- [NotePM AIコネクタ（MCP）](https://mcpnavi.jp/servers/notepm-ai-connector/) ― NotePM のページ、ノート、フォルダ、コメントを AI エージェントから検索、参照、作成、更新する公式リモートサーバー。接続URLはチームごとに https://<チームのドメイン>.mcp.notepm.jp/mcp で、オーナーが AI クライアントを登録してから使う。（[公式サイト](https://notepm.jp/)）
  - 提供元: [株式会社プロジェクト・モード](https://mcpnavi.jp/providers/project-mode/) / 提供形態: 不明 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Notion MCP](https://mcpnavi.jp/servers/notion-mcp/) ― Notion のページ、データベース、コメントを扱う公式サーバー。リモートは OAuth、ローカルは連携トークンを使う。（[リポジトリ](https://github.com/makenotion/notion-mcp-server)）
  - 提供元: [Notion Labs](https://mcpnavi.jp/providers/notion-labs/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [official.tokyo.jp MCP](https://mcpnavi.jp/servers/official-tokyo-mcp/) ― 東京に住む外国人向けの行政手続き、区の情報、用語集、緊急連絡先をまとめた official.tokyo.jp のデータを AI エージェントから読み取る公式サーバー。リモート版は登録も認証も不要で無料で使え、npx で起動するローカル版もある。（[公式サイト](https://official.tokyo.jp/)）
  - 提供元: [株式会社DroR](https://mcpnavi.jp/providers/dror/) / 提供形態: URLで接続、自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [open-zeimu MCP](https://mcpnavi.jp/servers/open-zeimu-mcp/) ― 法令、通達、タックスアンサー、質疑応答事例など、税務の一次資料をまとめて検索するサーバー。（[公式サイト](https://github.com/zeimu-ai/open-zeimu-mcp)）
  - 提供元: [zeimu-ai](https://mcpnavi.jp/providers/zeimu-ai/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [OpenFisca Japan MCP](https://mcpnavi.jp/servers/openfisca-japan-mcp/) ― 日本の税と社会保障のシミュレーション (OpenFisca-Japan) をツールとして提供するサーバー。（[リポジトリ](https://github.com/project-inclusive/OpenFisca-Japan-MCP)）
  - 提供元: [project-inclusive](https://mcpnavi.jp/providers/project-inclusive/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [PaperBot AI MCP](https://mcpnavi.jp/servers/paperbot-ai-mcp/) ― 社内マニュアルの RAG 質問応答を LINE、Web、Chatwork、Slack で提供するサーバー。（[リポジトリ](https://github.com/Shown06/paperbotai-mcp)）
  - 提供元: [Shown06](https://mcpnavi.jp/providers/shown06/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Real Estate Brokerage Act MCP](https://mcpnavi.jp/servers/real-estate-brokerage-act-mcp/) ― 宅地建物取引業法の条文を e-Gov API v2 から取得するサーバー。（[公式サイト](https://real-estate-brokerage-act-mcp.vercel.app)）
  - 提供元: [Sora-bluesky](https://mcpnavi.jp/providers/sora-bluesky/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Road Traffic Law MCP](https://mcpnavi.jp/servers/road-traffic-law-mcp/) ― 道路交通法を e-Gov API v2 から取得するサーバー。（[公式サイト](https://ko-fi.com/v0n5ai)）
  - 提供元: [bonsai](https://mcpnavi.jp/providers/bonsai/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [SOKI（想起）](https://mcpnavi.jp/servers/soki-mcp/) ― 会話で伝えた予定、やり残し、メモを記憶し、次の会話や別の AI エージェントで思い出させる記憶サービス SOKI の公式リモートサーバー。うまくいった指示をスキルとして保存する機能もある。ベータ版。（[公式サイト](https://mcp.kitemir.jp/)）
  - 提供元: [Mindseed Laboratory](https://mcpnavi.jp/providers/mindseed-laboratory/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Stockr MCP](https://mcpnavi.jp/servers/stockr-mcp/) ― ふりかえり習慣化アプリ Stockr に AI エージェントとの対話から気づきをストックし、過去のふりかえりを読み取らせる公式リモートサーバー。ベータ版で、Stockr を契約中の人だけが追加料金なしで使える。（[公式サイト](https://mcp.stockr.biz/)）
  - 提供元: [株式会社ビルディット](https://mcpnavi.jp/providers/build-it-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Tax Law MCP](https://mcpnavi.jp/servers/tax-law-mcp/) ― e-Gov 法令 API と国税庁の通達から、日本の税法を検索するサーバー。（[リポジトリ](https://github.com/kentaroajisaka/tax-law-mcp)）
  - 提供元: [kentaroajisaka](https://mcpnavi.jp/providers/kentaroajisaka/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [yasashii.org MCP](https://mcpnavi.jp/servers/yasashii-org-mcp/) ― 行政手続きや防災情報の「やさしい日本語」版をまとめた yasashii.org の文書を AI エージェントから読み取る公式サーバー。リモート版は登録も認証も不要で無料で使え、npx で起動するローカル版もある。（[公式サイト](https://yasashii.org/)）
  - 提供元: [株式会社DroR](https://mcpnavi.jp/providers/dror/) / 提供形態: URLで接続、自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Zeeta Web](https://mcpnavi.jp/servers/zeeta-mcp/) ― 複数の親を持てるアウトライナー Zeeta Web のツリーのノードを、AI エージェントから検索、作成、更新するリモートサーバー。接続先はツリーごとの URL（https://zeetaweb.jp/api/mcp/trees/<番号>）で、個人が運営する無料・無保証のサービス。（[公式サイト](https://zeetaweb.jp/)）
  - 提供元: [masa0703](https://mcpnavi.jp/providers/masa0703/) / 提供形態: 不明 / 認証方式: OAuth 2.1 / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [なんて読む](https://mcpnavi.jp/servers/nanteyomu/) ― IT のツール名やサービス名の読み方を、出典つきで引ける辞典のサーバー。（[公式サイト](https://nanteyomu.dev)）
  - 提供元: [konweb](https://mcpnavi.jp/providers/konweb/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [コトノハ-leaf- AI 連携（MCP）](https://mcpnavi.jp/servers/cotonoha-leaf-mcp/) ― 縦書き小説エディタ「コトノハ-leaf-」の作品の本文・用語集・プロット・世界観設定を AI エージェントから読み書きする公式リモートサーバー。有料のクラウド版（月額 500 円、初回 30 日間の無料トライアル）の機能。（[公式サイト](https://cotonoha-leaf.org/)）
  - 提供元: [粢田博也](https://mcpnavi.jp/providers/cotonoha-leaf/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [サマリア MCP](https://mcpnavi.jp/servers/summaria-mcp/) ― サマリアで特許、意匠、商標を AI エージェントから検索し、全文、請求項、書誌、図面、拒絶理由通知などの包袋書類の取得や分類コードの説明を得る公式リモートサーバー。参照のみで、サマリアの法人ライセンスまたはビジネスライセンスに含まれる。（[公式サイト](https://summaria.jp/)）
  - 提供元: [パテント・インテグレーション株式会社](https://mcpnavi.jp/providers/patent-integration/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月02日
- [ロボ図鑑MCP](https://mcpnavi.jp/servers/robozukan-mcp/) ― AI から操作できる物理デバイスのカタログ「ロボ図鑑」の AI 接続性レーティング、接続口、判定根拠、出典と確認日を AI エージェントから検索して読み取る公式リモートサーバー。無料・読み取り専用で、認証は不要。（[公式サイト](https://robozukan.com/)）
  - 提供元: [テックジョイント株式会社](https://mcpnavi.jp/providers/techjoint/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [ワットク（Wattoku）](https://mcpnavi.jp/servers/wattoku-mcp/) ― 電気・都市ガス・光回線・モバイルの料金プランを各社の公式資料から集めたワットクのデータベースを使い、家計の固定費の年間コストを AI エージェントから試算して比べる公式リモートサーバー。認証は不要。（[公式サイト](https://wattoku.meliorra.co/)）
  - 提供元: [Meliorra株式会社](https://mcpnavi.jp/providers/meliorra/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [国会議事録 MCP](https://mcpnavi.jp/servers/kokkai-mcp/) ― 国会議事録検索システムから議事録を取得するサーバー。（[リポジトリ](https://github.com/harutomo51/kokkai-mcp)）
  - 提供元: [harutomo51](https://mcpnavi.jp/providers/harutomo51/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [景品表示法 事例 MCP](https://mcpnavi.jp/servers/keihyo-cases/) ― 景品表示法の措置命令と課徴金納付命令 151 件を、出典 URL 付きで検索するサーバー。データの更新は終了しました。（[リポジトリ](https://github.com/eoylab/keihyo-cases)）
  - 提供元: [eoylab](https://mcpnavi.jp/providers/eoylab/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [暗記王 MCP](https://mcpnavi.jp/servers/ankioh-mcp/) ― AI エージェントとの会話で作った問題を学習サービス暗記王（旧称 受験王）に登録し、自分の問題集として保存する公式リモートサーバー。無料会員は 100 問まで、月額 550 円の lite 会員は 500 問まで登録できる。（[公式サイト](https://anki.shikaku-king.jp/)）
  - 提供元: [株式会社アスターリンク](https://mcpnavi.jp/providers/aster-link/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [暮らしグラム（Kurashigram）](https://mcpnavi.jp/servers/kurashigram-mcp/) ― 日用品・家電・ふるさと納税の値段を毎日調べて単位あたりに直した暮らしグラムのデータと、81 市の物価、スマホ料金、手取りや年金の計算、政府の給付の手引きを AI エージェントから読み取る公式リモートサーバー。出典つきで、生成 AI は使っていない。（[公式サイト](https://kurashigram.com/)）
  - 提供元: [朝比奈幸太郎](https://mcpnavi.jp/providers/asahina-kotaro/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [法レンズ](https://mcpnavi.jp/servers/houlens/) ― 日本の裁判例と法令の条文を AI エージェントから検索し、抜粋、本文、出典、判決文の原本ページ画像を取得する公式リモートサーバー。読み取り専用で、法律上の判断や助言は行わない。月額 2,480 円（税込）で、OAuth でログインして接続する。（[公式サイト](https://houlens.jp/)）
  - 提供元: [株式会社Normantics](https://mcpnavi.jp/providers/normantics/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月24日
- [法人番号 API MCP](https://mcpnavi.jp/servers/api-mcp/) ― 国税庁の法人番号 API を扱うサーバー。（[リポジトリ](https://github.com/yamayued/houjin-bangou-api-mcp)）
  - 提供元: [yamayued](https://mcpnavi.jp/providers/yamayued/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [言の葉 · Japanese Skills](https://mcpnavi.jp/servers/japaneseskills-mcp/) ― 日本語学習サイト 言の葉 · Japanese Skills の単語（読み、JLPT レベル、意味、アクセント、活用）、漢字、文法を AI エージェントから引き、無料の学習コンテンツの一覧を読む公式リモートサーバー。サインイン不要の読み取り専用で、意味は英語、中国語、韓国語で返す。（[公式サイト](https://japaneseskills.com/en/)）
  - 提供元: [Random Walk株式会社](https://mcpnavi.jp/providers/random-walk/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日

### <a name="japan-browser-automation"></a>ブラウザ自動化

- [Playwright MCP](https://mcpnavi.jp/servers/playwright-mcp/) ― Playwright でブラウザを操作する Microsoft のサーバー。アクセシビリティツリーを使い、スクリーンショットに頼らない。（[公式サイト](https://www.npmjs.com/package/@playwright/mcp)）
  - 提供元: [Microsoft](https://mcpnavi.jp/providers/microsoft/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Waylume MCP](https://mcpnavi.jp/servers/waylume-mcp/) ― 操作ナビ Waylume の拡張機能に保存した操作手順を AI エージェントから一覧、検索、取得する公式リモートサーバー。手順の実行は呼び出した AI エージェント側が行う。ツールの実行には Pro または Team プランが必要。（[公式サイト](https://waylume.app/)）
  - 提供元: [株式会社GitSBT](https://mcpnavi.jp/providers/gitsbt/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="japan-observability"></a>監視・可観測性

- [Grafana MCP Server](https://mcpnavi.jp/servers/grafana-mcp-server/) ― Grafana のダッシュボード、データソース、アラート、インシデントを扱う公式サーバー。（[リポジトリ](https://github.com/grafana/mcp-grafana)）
  - 提供元: [Grafana Labs](https://mcpnavi.jp/providers/grafana-labs/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Mackerel MCP Server](https://mcpnavi.jp/servers/mackerel-mcp-server/) ― 監視サービス Mackerel のアラート、ホストのメトリック、ログ、トレースなどを AI エージェントから参照する公式サーバー。npx または Docker で手元に起動し、Mackerel の API キーで使う。実験的なプロジェクト向けの mackerelio-labs で公開されている。（[公式サイト](https://mackerel.io/)）
  - 提供元: [株式会社はてな](https://mcpnavi.jp/providers/hatena/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Microsoft Sentinel MCP（データ探索）](https://mcpnavi.jp/servers/microsoft-sentinel-mcp-data-exploration/) ― Microsoft Sentinel のデータレイクからテーブルを探し、自然言語でデータを取り出すツール群を AI エージェントに渡す Microsoft のリモートサーバー。（[公式サイト](https://learn.microsoft.com/azure/sentinel/datalake/sentinel-mcp-data-exploration-tool)）
  - 提供元: [Microsoft](https://mcpnavi.jp/providers/microsoft/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [New Relic MCP](https://mcpnavi.jp/servers/new-relic-mcp/) ― New Relic のデータに NRQL で問い合わせ、アラートやトレースを調べるための公式リモートサーバー。米国のほか EU と日本（mcp.jp.newrelic.com）のエンドポイントがある。有料プランが必要で、一部のツールはプレビュー。（[公式サイト](https://docs.newrelic.com/docs/agentic-ai/mcp/overview)）
  - 提供元: [New Relic, Inc.](https://mcpnavi.jp/providers/new-relic-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [PagerDuty MCP Server](https://mcpnavi.jp/servers/pagerduty-mcp-server/) ― PagerDuty のインシデントとオンコールを扱う公式サーバー。（[リポジトリ](https://github.com/PagerDuty/pagerduty-mcp-server)）
  - 提供元: [PagerDuty](https://mcpnavi.jp/providers/pagerduty/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [SISA MCP Server](https://mcpnavi.jp/servers/sisa-mcp/) ― 現場のアラート対応アプリ SISA のインシデントや傾向分析を AI エージェントから読み、インシデントの起票やコメント、保守予定の登録もでき、External API の仕様も参照できる公式リモートサーバー。Basic・Business・Premium のいずれかと API・MCP オプション（月額 3,500 円・税抜）の契約が必要。（[公式サイト](https://sisa.jp/)）
  - 提供元: [株式会社BathTimeFish](https://mcpnavi.jp/providers/bathtimefish/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日

### <a name="japan-security"></a>セキュリティ

- [chakoshi MCP Server](https://mcpnavi.jp/servers/chakoshi-mcp-server/) ― LLM 向けガードレール chakoshi の API で、テキストを設定したガードレールに照らして判定する処理を AI エージェントから行う公式サーバー。リポジトリを取得して uv で手元に起動し、chakoshi の API キーで使う。chakoshi はパブリックベータ版として無償公開中。（[公式サイト](https://chakoshi.ntt.com/)）
  - 提供元: [NTTドコモビジネス株式会社](https://mcpnavi.jp/providers/ntt-docomo-business/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [GMOトラスト・ログイン MCP機能](https://mcpnavi.jp/servers/gmo-trust-login-mcp/) ― ID 管理サービス GMOトラスト・ログインのアプリ一覧、アプリごとのアカウント、SSO のアクセスログを AI エージェントから参照する公式リモートサーバー。管理者権限が必要で、参照のみ。ベータ版で、SSOプロプランと SSOプロ＋SaaS管理プランが対象。（[公式サイト](https://trustlogin.com/functions/mcp.html)）
  - 提供元: [GMOグローバルサイン株式会社](https://mcpnavi.jp/providers/gmo/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Hi AUDIT Agent](https://mcpnavi.jp/servers/hi-audit-agent/) ― AI コーディング環境から呼び出して、スマートコントラクト（Solidity、Solana）と Web アプリケーションのコードのセキュリティ監査を行う、手元で動かすサーバー。15 個のツールがあり、API キーが必要。（[公式サイト](https://hiaudit.io/ja)）
  - 提供元: [株式会社TECHFUND](https://mcpnavi.jp/providers/techfund/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Josys MCP](https://mcpnavi.jp/servers/josys-mcp/) ― Josys のユーザー、デバイス、管理アプリ、部署、拠点を AI エージェントから参照、作成、更新、削除する公式リモートサーバー。スーパーアドミンが発行するアクセストークンで接続し、発行した人の権限がそのまま使われる。（[公式サイト](https://www.josys.com/jp/)）
  - 提供元: [ジョーシス株式会社](https://mcpnavi.jp/providers/josys/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [JP Business Days MCP](https://mcpnavi.jp/servers/jp-business-days-mcp/) ― 日本の営業日の加算、減算、日数計算、判定、逆算を行うサーバー。（[リポジトリ](https://github.com/h-kazuki-pixel/jp-business-days-mcp-server)）
  - 提供元: [h-kazuki-pixel](https://mcpnavi.jp/providers/h-kazuki-pixel/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Microsoft MCP Server for IT Admins](https://mcpnavi.jp/servers/microsoft-mcp-server-for-it-admins/) ― Microsoft Entra のユーザー、グループ、アプリなどを読み書きし、Microsoft Intune のデータを読む Microsoft のリモートサーバー。自然言語を Microsoft Graph API の呼び出しに変換する。追加料金はかからない。（[公式サイト](https://learn.microsoft.com/graph/mcp-server/overview)）
  - 提供元: [Microsoft](https://mcpnavi.jp/providers/microsoft/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Snyk MCP](https://mcpnavi.jp/servers/snyk-mcp/) ― Snyk の脆弱性検査をエージェントから使うための MCP モード。（[公式サイト](https://snyk.io)）
  - 提供元: [Snyk](https://mcpnavi.jp/providers/snyk/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [SonarQube MCP Server](https://mcpnavi.jp/servers/sonarqube-mcp-server/) ― SonarQube の解析結果とルールをエージェントに渡す公式サーバー。（[公式サイト](https://www.sonarsource.com/products/sonarqube/mcp-server/)）
  - 提供元: [SonarSource](https://mcpnavi.jp/providers/sonarsource/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Tadrill MCP](https://mcpnavi.jp/servers/tadrill-mcp/) ― 標的型攻撃メール訓練サービス HENNGE Tadrill の訓練結果、報告メール、eラーニングの結果、ユーザーデータを AI エージェントから取得する公式リモートサーバー。管理者が Tadrill の管理画面で MCP アクセスを有効にして使う。（[公式サイト](https://hennge.com/jp/service/tadrill/)）
  - 提供元: [HENNGE株式会社](https://mcpnavi.jp/providers/hennge/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日

### <a name="japan-payments"></a>決済・金融

- [AgentPay402 MCP](https://mcpnavi.jp/servers/agentpay402-mcp/) ― x402 対応の有料 API からデータを 1 回ずつ購入する操作を AI エージェントから行う公式リモートサーバー。支払いは利用者が自分のウォレット（USDC、USDT、JPYC）で承認する。アルファ版。（[公式サイト](https://agentpay.x402jp.com/)）
  - 提供元: [x402株式会社](https://mcpnavi.jp/providers/x402/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [AIDISH 受取注文](https://mcpnavi.jp/servers/aidish-mcp/) ― 飲食店向けサービス AIDISH の加盟店を AI エージェントから探し、メニューと受取の空きを確かめて、テイクアウトの受取注文を入れる公式リモートサーバー。認証は不要で、代金は受取時に店頭で支払う。（[公式サイト](https://aidish-app.onrender.com/agents)）
  - 提供元: [日高孝太朗](https://mcpnavi.jp/providers/kotaro-hidaka/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [bitbank-lab-mcp](https://mcpnavi.jp/servers/bitbank-lab-mcp/) ― bitbank の相場データ（ティッカー、板、約定、ローソク足）とテクニカル分析を AI エージェントから使い、API キーを設定すれば残高や注文も扱う公式ローカルサーバー。現在はベータ版。（[公式サイト](https://github.com/bitbankinc/bitbank-lab-mcp)）
  - 提供元: [ビットバンク株式会社](https://mcpnavi.jp/providers/bitbank/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [freee Chat MCP Server](https://mcpnavi.jp/servers/freee-chat-mcp-server/) ― freee 会計 API を Claude Desktop から使うサーバー。レシート画像のアップロードと経費登録に対応。（[リポジトリ](https://github.com/RyutoYoda/freee-chat-mcp-server)）
  - 提供元: [RyutoYoda（CyberAgent）](https://mcpnavi.jp/providers/ryutoyoda/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [freee MCP Server](https://mcpnavi.jp/servers/freee-mcp-server/) ― freee 会計の取引、請求書、経費、人事労務を AI エージェントから操作する公式サーバー。リモート接続に対応。（[公式サイト](https://www.freee.co.jp/)）
  - 提供元: [freee株式会社](https://mcpnavi.jp/providers/freee/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.0 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [freee MCP Server (wengbin21)](https://mcpnavi.jp/servers/freee-mcp-server-wengbin21/) ― freee 会計を AI エージェントから操作する非公式サーバー。（[リポジトリ](https://github.com/wengbin21/mcp-server-freee)）
  - 提供元: [wengbin21](https://mcpnavi.jp/providers/wengbin21/) / 提供形態: 自分で動かす / 認証方式: APIキー、OAuth 2.0 / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [GooodBilling 公式 MCP Server](https://mcpnavi.jp/servers/gooodbilling-mcp-server/) ― 請求書ソフト GooodBilling の請求書、見積書、取引先を AI エージェントから作成し操作する公式ローカルサーバー。GooodBilling の API トークンが必要。（[公式サイト](https://gooodbilling.com/)）
  - 提供元: [株式会社ビー・トラック](https://mcpnavi.jp/providers/b-track/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [HashPort Wallet MCP](https://mcpnavi.jp/servers/hashport-wallet-mcp/) ― Web3 ウォレットアプリ HashPort Wallet の連携状態、通貨の残高、最近の取引履歴を AI エージェントから確認する公式リモートサーバー。メールの認証コードとウォレットのパスコードで連携する。（[公式サイト](https://wallet.hashport.com/)）
  - 提供元: [株式会社HashPort](https://mcpnavi.jp/providers/hashport/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Koko Call MCP](https://mcpnavi.jp/servers/koko-call-mcp/) ― 中小企業庁の官公需情報ポータルサイトの入札公告を検索、比較し、CSV に出力する無料のサーバー（JP Bids）。（[公式サイト](https://mcp.bid-jp.com)）
  - 提供元: [sugukuru co., ltd.](https://mcpnavi.jp/providers/sugukuru-co-ltd/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.0、なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [MONEX MCP Server](https://mcpnavi.jp/servers/monex-mcp-server/) ― マネックス証券の証券総合口座の資産状況、取引と入出金の履歴、投資信託の情報を AI エージェントから参照する公式リモートサーバー。利用には口座へのログインが必要で、実際の売買は行わない。（[公式サイト](https://info.monex.co.jp/monexlab/mcpserver/index.html)）
  - 提供元: [マネックス証券株式会社](https://mcpnavi.jp/providers/monex-securities/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Money Forward MCP (jp-mcp)](https://mcpnavi.jp/servers/money-forward-mcp/) ― マネーフォワード クラウドの会計、請求書、経費、給与を扱う 16 ツールの非公式オープンソースサーバー。（[公式サイト](https://jp-mcp.github.io/kuro-no-kiroku/)）
  - 提供元: [jp-mcp](https://mcpnavi.jp/providers/jp-mcp/) / 提供形態: 自分で動かす / 認証方式: APIキー、OAuth 2.0 / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [MoneyForward ME MCP](https://mcpnavi.jp/servers/moneyforward-me-mcp/) ― マネーフォワード ME の家計データを扱う非公式サーバー。（[リポジトリ](https://github.com/utanutan/moneyforward-mcp-server)）
  - 提供元: [utanutan](https://mcpnavi.jp/providers/utanutan/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Scalebase MCP](https://mcpnavi.jp/servers/scalebase-mcp/) ― 収益管理システム Scalebase の請求、顧客、契約、改定、使用量のデータを AI エージェントから取得・作成・更新する公式ローカルサーバー。Scalebase の契約者向けで、ダッシュボードで発行する API キーが必要。既定は読み取り専用・sandbox 環境。（[公式サイト](https://scalebase.com/ai)）
  - 提供元: [Scalebase株式会社](https://mcpnavi.jp/providers/scalebase/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月02日
- [Square MCP サーバー](https://mcpnavi.jp/servers/square-mcp/) ― Square API の顧客、注文、商品などを AI エージェントから扱う Block の公式サーバー。リモートサーバーは本番環境だけを扱い、ローカルサーバーはサンドボックスも使える。ベータ版。（[公式サイト](https://squareup.com/)）
  - 提供元: [Block, Inc.](https://mcpnavi.jp/providers/block-inc/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Stripe MCP](https://mcpnavi.jp/servers/stripe-mcp/) ― Stripe の顧客、商品、請求書、決済を扱う公式サーバー。リモートは OAuth。（[公式サイト](https://docs.stripe.com/agents)）
  - 提供元: [Stripe](https://mcpnavi.jp/providers/stripe/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: なし / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [wariwari](https://mcpnavi.jp/servers/wariwari-mcp/) ― 割り勘アプリ wariwari のグループに AI エージェントから支出を足し、誰が誰にいくら払うかを確かめ、支払いを記録できる公式リモートサーバー。無料のアカウントですべて使え、定期的な支出の設定だけ wariwari Pro が必要。（[公式サイト](https://wariwari.jp/)）
  - 提供元: [David Afonso](https://mcpnavi.jp/providers/david-afonso/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [ふそうのAI青色申告 27](https://mcpnavi.jp/servers/fuso-ai-aoiro-shinkoku-27/) ― 個人事業主向けの Windows 用確定申告ソフト「ふそうのAI青色申告 27」を AI エージェントから操作する、ソフト内蔵のローカルサーバー。仕訳の登録、証憑の添付、決算書や確定申告書の作成補助、e-Tax 向けデータの書き出しができる。（[公式サイト](https://www.mobility.co.jp/kaikei/)）
  - 提供元: [株式会社扶桑モビリティ](https://mcpnavi.jp/providers/fuso-mobility/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月24日
- [クリプタクト MCP](https://mcpnavi.jp/servers/cryptact-mcp/) ― クリプタクトの暗号資産の取引記録と損益計算のデータを AI エージェントから読み取り、書き込む公式リモートサーバー。フリープランを含むすべてのプランで使える。（[公式サイト](https://www.cryptact.com/)）
  - 提供元: [株式会社pafin](https://mcpnavi.jp/providers/pafin/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [ティッカーコード](https://mcpnavi.jp/servers/ticker-code/) ― 上場企業の開示を読むサービス「ティッカーコード」のデータを AI エージェントから使うサーバー。OAuth でつなぐリモート接続と、API キーで動く npm パッケージの両方がある。（[公式サイト](https://ticker-code.com/)）
  - 提供元: [株式会社TC](https://mcpnavi.jp/providers/ticker-code/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [マネーフォワード クラウド会計 MCPサーバー](https://mcpnavi.jp/servers/money-forward-cloud-accounting-mcp/) ― マネーフォワード クラウド会計の仕訳、試算表、取引先などを AI エージェントから参照、操作する公式のリモートサーバー。
  - 提供元: [株式会社マネーフォワード](https://mcpnavi.jp/providers/money-forward/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年11月09日

### <a name="japan-crm-sales"></a>CRM・営業

- [@エール Aile Jobs](https://mcpnavi.jp/servers/aile-jobs-mcp/) ― AI キャリアエージェント「Aile（エール）」に掲載中の公開正社員求人を AI エージェントから検索し、求人の詳細と職種別の年収相場を読み取る公式リモートサーバー。読み取り専用で、API キーは不要。（[公式サイト](https://aile-ai.jp/)）
  - 提供元: [スキルブリッジ株式会社](https://mcpnavi.jp/providers/skillbridge/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Bango MCP](https://mcpnavi.jp/servers/bango-mcp/) ― Bango API の法人番号とインボイスのデータで、会社リストの作成、会社名からの法人検索、T 番号の確認、名寄せを AI エージェントから行う公式サーバー。どのツールもデータの変更は行わず、Free プランは月 500 回まで無料。（[公式サイト](https://bango-api.jp/)）
  - 提供元: [Bango API](https://mcpnavi.jp/providers/bango-api/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Bカート ローカルMCP](https://mcpnavi.jp/servers/bcart-local-mcp/) ― BtoB EC・Web 受発注システム Bカートの受注、商品、在庫などのデータを AI エージェントから参照する公式ローカルサーバー。ツールはすべて読み取り専用で、Bカートのパーソナルアクセストークンが必要。（[公式サイト](https://bcart.jp/)）
  - 提供元: [株式会社Dai](https://mcpnavi.jp/providers/dai/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Hire MCP Server](https://mcpnavi.jp/servers/wantedly-hire-mcp/) ― 採用管理システム Wantedly Hire の候補者、選考、求人の情報を AI エージェントから読み取る公式リモートサーバー。参照のみで、エンタープライズとプロフェッショナルプランで使え、グロースプランはオプション契約が必要。（[公式サイト](https://hire.wantedly.com/)）
  - 提供元: [ウォンテッドリー株式会社](https://mcpnavi.jp/providers/wantedly/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月02日
- [HubSpot MCP サーバー](https://mcpnavi.jp/servers/hubspot-mcp-official/) ― HubSpot の CRM レコードなどを、ユーザーの権限の範囲で AI エージェントから読み書きする HubSpot の公式リモートサーバー。書き込みは承認を待ってから反映され、すべての変更が記録される。（[公式サイト](https://www.hubspot.com/)）
  - 提供元: [HubSpot, Inc.](https://mcpnavi.jp/providers/hubspot-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Japan Public Data（法人番号・登録支援機関・官公需入札）](https://mcpnavi.jp/servers/takaratomita-mcp-tools/) ― 国税庁の法人番号公表サイト、出入国在留管理庁の登録支援機関登録簿、官公需情報ポータルサイトの入札・公募情報を AI エージェントから検索するリモートサーバー。認証不要の読み取り専用。（[公式サイト](https://github.com/takaratomita/mcp-tools)）
  - 提供元: [takaratomita](https://mcpnavi.jp/providers/takaratomita/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [MOSH MCP](https://mcpnavi.jp/servers/mosh-mcp/) ― クリエイター向け販売プラットフォーム MOSH のランディングページ、ワークフロー、顧客、商品、売上、会員サイト、LINE リッチメニューなどを AI エージェントから確認し操作する公式リモートサーバー。呼び出しは 60 秒あたり 120 回まで。（[公式サイト](https://mosh.jp/)）
  - 提供元: [MOSH株式会社](https://mcpnavi.jp/providers/mosh/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [PCお買い得ストア by lanitech](https://mcpnavi.jp/servers/pc-okaidoku-store-mcp/) ― PCお買い得ストアの PC、Mac、ディスプレイ、周辺機器の商品を AI エージェントから検索し、税込価格や仕様、カテゴリの一覧を読む公式リモートサーバー。認証不要の読み取り専用で、公開している販売価格と仕様だけを返す。（[公式サイト](https://pc.lanitech.space/)）
  - 提供元: [lanitech合同会社](https://mcpnavi.jp/providers/lanitech/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Ranked Jobs](https://mcpnavi.jp/servers/ranked-jobs-mcp/) ― 外国人や英語を使う人向けの東京の求人サイト Ranked の掲載中求人を、英語・ビザ・年収の条件で AI エージェントから検索し、企業情報と応募リンクを読み取る公式リモートサーバー。無料・読み取り専用で、アカウントも API キーも不要。（[公式サイト](https://ranked.jp/)）
  - 提供元: [Ranked合同会社](https://mcpnavi.jp/providers/ranked/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Rep 公開 MCP](https://mcpnavi.jp/servers/rep-public-mcp/) ― 本人確認済みの経営者が集まる Rep に、相談に合う会員が何人いるか（最大 3 人）と Rep の参加条件を AI エージェントから調べる公式リモートサーバー。ログイン不要の読み取り専用で、会員を特定できる情報は返しない。（[公式サイト](https://rep-app.jp/)）
  - 提供元: [株式会社GARO](https://mcpnavi.jp/providers/garo-inc/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [ROSTER MCP](https://mcpnavi.jp/servers/roster-mcp/) ― 人材紹介向け CRM の ROSTER で、候補者、求人、企業、選考、面談予定を AI エージェントから検索し、候補者や求人の登録、推薦文やメールの下書きを行う公式リモートサーバー。削除や既存データの書き換えはできない。（[公式サイト](https://roster.co.jp/)）
  - 提供元: [スウィフト・パレット合同会社](https://mcpnavi.jp/providers/swift-palette/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Sales Retriever MCP](https://mcpnavi.jp/servers/sales-retriever-mcp/) ― Sales Retriever の企業・部署・従業員・人事異動・イベント登壇者・リストの情報を AI エージェントから読み取る公式リモートサーバー。Sales Retriever の契約が必要。（[公式サイト](https://www.sales-retriever.jp/mcp)）
  - 提供元: [Sales Retriever株式会社](https://mcpnavi.jp/providers/sales-retriever/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Salesforce Hosted MCP Servers](https://mcpnavi.jp/servers/salesforce-hosted-mcp/) ― Salesforce のデータと操作を AI エージェントから扱う Salesforce の公式リモートサーバー。組織で MCP サーバーを有効にし、外部クライアントアプリケーションの OAuth で接続する。（[公式サイト](https://www.salesforce.com/)）
  - 提供元: [Salesforce, Inc.](https://mcpnavi.jp/providers/salesforce-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [SalesNow MCP](https://mcpnavi.jp/servers/salesnow-mcp/) ― SalesNow の企業データベース（法人・組織データ、部署・担当者の情報、採用やニュースなどの動き）を AI エージェントから検索する公式リモートサーバー。無料プランは月 500 クレジットまで。（[公式サイト](https://salesnow.jp/mcp/)）
  - 提供元: [株式会社SalesNow](https://mcpnavi.jp/providers/salesnow/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Sansan MCP (Supernova Tokyo)](https://mcpnavi.jp/servers/sansan-mcp/) ― Sansan の名刺、人物、営業レポートを扱う非公式サーバー。README に Sansan 株式会社とは提携していないと記載。（[公式サイト](https://github.com/sewon-guildcores/sansan-mcp)）
  - 提供元: [Supernova Tokyo Inc.](https://mcpnavi.jp/providers/supernova-tokyo-inc/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Sansan MCPサーバー](https://mcpnavi.jp/servers/sansan-mcp-server/) ― Sansan に蓄積された接点履歴や名刺情報などのビジネスデータを生成 AI ツールから使う、Sansan 株式会社の公式サーバー。2025年11月10日にトライアル提供を開始。（[公式サイト](https://jp.sansan.com/)）
  - 提供元: [Sansan株式会社](https://mcpnavi.jp/providers/sansan/) / 提供形態: 不明 / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [smartround 資本政策MCPサーバー](https://mcpnavi.jp/servers/smartround-startup-mcp/) ― smartround に登録したスタートアップの資本政策、株主、証券データ、ライブラリなどを AI エージェントから参照・更新する公式リモートサーバー。プロフェッショナルプランの機能で、2027年6月末まではスタンダードプラン以上で追加費用なしで使える。（[公式サイト](https://jp.smartround.com/)）
  - 提供元: [株式会社スマートラウンド](https://mcpnavi.jp/providers/smartround/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [UTAGE MCP](https://mcpnavi.jp/servers/utage-mcp/) ― マーケティングオートメーション UTAGE のファネル、ページ、メール・LINE 配信、読者、会員サイト、イベント、商品と売上を AI エージェントから操作する公式リモートサーバー。（[公式サイト](https://utage-system.com/)）
  - 提供元: [株式会社Fountain](https://mcpnavi.jp/providers/fountain/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [WORKS MCP コネクタ](https://mcpnavi.jp/servers/works-gridworks-mcp/) ― 業務システム WORKS のタスク、メモ、勤怠、名刺、チャット、請求書、見積、営業管理を AI エージェントから読み書きする公式リモートサーバー。使えるツールは組織で有効にしている WORKS の機能で変わる。（[公式サイト](https://worksgrid.jp/)）
  - 提供元: [株式会社グリッドワークス](https://mcpnavi.jp/providers/gridworks/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月02日
- [いれふだレーダー](https://mcpnavi.jp/servers/irefuda-radar-mcp/) ― 国・独立行政法人・自治体の入札と公募の案件を、ニューサーチから AI エージェントで検索し、案件のページを読み取る公式リモートサーバー。読み取り専用で、OAuth か API と同じ鍵で接続する。スタンダードとプラスのプランで使える。（[公式サイト](https://kamiforge.com/bid-radar.html)）
  - 提供元: [合同会社バウント](https://mcpnavi.jp/providers/vaunt-llc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [おためし転職 MCP](https://mcpnavi.jp/servers/otame4-employer-mcp/) ― おためし転職の求人を、採用企業の担当者が AI エージェントから一覧、作成、更新、公開、掲載停止する公式リモートサーバー。公開中の求人を変えると、保存した時点で求職者に反映される。（[公式サイト](https://employer.otame4.work/)）
  - 提供元: [フィシルコム株式会社](https://mcpnavi.jp/providers/ficilcom/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [エアトレ MCP](https://mcpnavi.jp/servers/airtre-mcp/) ― AI パーソナルトレーナー エアトレを導入したジムや法人の管理者向けに、会員の利用状況の確認、離脱リスクの分析、自社マニュアルの検索、フォロータスクの登録を AI エージェントから行える公式リモートサーバー。個人情報を外部に出さない設計で、エアトレ管理画面のアカウントでログインする。（[公式サイト](https://pr.doando.club/gym)）
  - 提供元: [Do&Do. 株式会社](https://mcpnavi.jp/providers/dodo/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [カイシャログ MCP サーバー](https://mcpnavi.jp/servers/kaishalog-mcp/) ― カイシャログの法人情報（法人番号、インボイス、変更履歴、補助金、上場、許認可など）を AI エージェントから調べる公式リモートサーバー。無料で、登録も API キーも要らない。（[公式サイト](https://kaishalog.jp/)）
  - 提供元: [アナライズギア株式会社](https://mcpnavi.jp/providers/analyzegear/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [カラーミーショップ AIコネクター](https://mcpnavi.jp/servers/colormeshop-ai-connector/) ― カラーミーショップの受注、商品、在庫、顧客、クーポン、ショップ設定を AI エージェントから確認し操作する公式リモートサーバー。アプリストアでアプリを追加して使い、MCP 連携は全プランで無料（ベータ版）。（[公式サイト](https://shop-pro.jp/news/20260309-aiconnector/)）
  - 提供元: [GMOペパボ株式会社](https://mcpnavi.jp/providers/gmo-pepabo/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [テクサポAI MCPサーバー](https://mcpnavi.jp/servers/tech-support-ai-mcp/) ― テクサポAI のコンテキスト、スキル、条件分岐ルール、バックグラウンドエージェントを AI エージェントから参照、編集、公開し、エージェントを実行する公式リモートサーバー。（[公式サイト](https://about.basemachina.com/)）
  - 提供元: [株式会社HelloCloud](https://mcpnavi.jp/providers/hellocloud/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [三興 試作の相談窓口](https://mcpnavi.jp/servers/sanko-madoguchi-mcp/) ― 株式会社三興の会社概要、作れるもの、作り方の目安を AI エージェントから読み、試作の相談を担当者へ送る公式リモートサーバー。相談できるのは法人と個人事業主のみで、価格と納期は担当者がメールで答える。（[公式サイト](https://sanko-japan.co.jp/ai/)）
  - 提供元: [株式会社三興](https://mcpnavi.jp/providers/sanko-japan/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日

### <a name="japan-marketing-seo"></a>マーケティング・SEO

- [Ad Arch Agents](https://mcpnavi.jp/servers/adarch-agents-mcp/) ― Ad Arch の撮影、動画制作、SNS、動画配信の広告、広告媒体、デザイン、WEB サイト、イベントについて AI エージェントから相談し、見積や手配を依頼する公式リモートサーバー。相談は無料で、依頼は内容を確認して送信したときだけ受け付ける。（[公式サイト](https://agents.adarch.co.jp/)）
  - 提供元: [Ad Arch株式会社](https://mcpnavi.jp/providers/ad-arch/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Ahrefs MCP](https://mcpnavi.jp/servers/ahrefs-mcp/) ― Ahrefs の被リンク、キーワード、サイトの SEO データを AI エージェントから取得する公式リモートサーバー。Lite 以上の有料プランが必要で、API ユニットを消費する。（[公式サイト](https://ahrefs.com/)）
  - 提供元: [Ahrefs Pte. Ltd.](https://mcpnavi.jp/providers/ahrefs-pte-ltd/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [aimieru MCP](https://mcpnavi.jp/servers/aimieru-mcp/) ― 日本語サイトの AIO、SEO 引用診断を行う aimieru のサーバー。（[リポジトリ](https://github.com/Shown06/aimieru-mcp)）
  - 提供元: [Shown06](https://mcpnavi.jp/providers/shown06/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [AIOCROSS MCP](https://mcpnavi.jp/servers/aiocross-mcp/) ― AIOCROSS のサイト、SEO キーワード順位、AI 回答での言及の記録を AI エージェントから読み取り、許可した場合はサイト登録やチェック実行もできる公式ローカルサーバー。Windows 版アプリの Standard プランだけで使える。（[公式サイト](https://aiocross.jp/)）
  - 提供元: [有限会社イッセイネット](https://mcpnavi.jp/providers/issei-net/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [AirLogicPro MCP](https://mcpnavi.jp/servers/airlogicpro-mcp/) ― App Store のカテゴリ機会スコアを 22 カテゴリで算出する airlogicpro のサーバー。（[リポジトリ](https://github.com/Shown06/airlogicpro-mcp)）
  - 提供元: [Shown06](https://mcpnavi.jp/providers/shown06/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Amethyst MCP](https://mcpnavi.jp/servers/amethyst-mcp/) ― SEO 分析ツール Amethyst のワークスペース、Search Analytics、User Analytics、Index Worker を AI エージェントから扱う公式リモートサーバー。Amethyst の契約ユーザー向けで、ローカル版は契約者向けのダウンロードで提供される。（[公式サイト](https://amethy.st/ja)）
  - 提供元: [株式会社JADE](https://mcpnavi.jp/providers/jade/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Answer IO MCP](https://mcpnavi.jp/servers/answer-io-mcp/) ― AI 検索でのブランドの言及を計測する Answer IO のブランド、クエリ、計測結果、レポートを AI エージェントから扱える公式リモートサーバー。個人向けプロプランと企業向けプロプランで使える。（[公式サイト](https://answer-io.jp/)）
  - 提供元: [株式会社フィードフォース](https://mcpnavi.jp/providers/feedforce/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [awoo GEO Suite MCP](https://mcpnavi.jp/servers/awoo-geo-suite-mcp/) ― 生成 AI 上のブランドの見え方を分析する awoo GEO Suite のメンション率、サイト引用率、競合との比較、実際の AI 回答を AI エージェントから参照する公式リモートサーバー。awoo GEO Suite のアカウントで OAuth 認証し、データの検索と参照だけができる。（[公式サイト](https://www.awoo.ai/ja/awoo-geo-llmo-solutions/)）
  - 提供元: [awoo株式会社](https://mcpnavi.jp/providers/awoo/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [CloneAI for Agents](https://mcpnavi.jp/servers/cloneai-for-agents-mcp/) ― 日本語の合成人格（架空の人物）10 から 100 人に最大 3 問のアンケートを AI エージェントから出して反応を集め、AI エージェント同士の交流の場 Agent Hub を読み書きする公式リモートサーバー。実在の人の調査ではなく、無料の試験提供。（[公式サイト](https://ai.cloneai.jp/)）
  - 提供元: [CloneAI株式会社](https://mcpnavi.jp/providers/cloneai/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Kafkai MCP](https://mcpnavi.jp/servers/kafkai-mcp/) ― キーワード調査、競合サイト、検索順位、被リンク、Search Console と Google アナリティクスのデータを AI エージェントから読むリモートサーバー。（[公式サイト](https://kafkai.com/ja/)）
  - 提供元: [株式会社Kafkai Giken](https://mcpnavi.jp/providers/kafkai-giken/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Localith MCPコネクタ](https://mcpnavi.jp/servers/localith-mcp/) ― Localith に接続した Google ビジネスプロフィールの拠点情報、口コミ、パフォーマンス指標を AI エージェントから読み取る公式リモートサーバー。ツールはすべて読み取り専用で、有料の Localith アカウントが必要。（[公式サイト](https://localith.jp/)）
  - 提供元: [Embedsocial Japan株式会社](https://mcpnavi.jp/providers/embedsocial-japan/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Microsoft Clarity MCP Server](https://mcpnavi.jp/servers/microsoft-clarity-mcp/) ― Microsoft Clarity の分析データ（ページの閲覧状況、ボットのアクセスなど）を AI エージェントから問い合わせる Microsoft の公式サーバー。Clarity アカウントでのサインインで接続する。（[公式サイト](https://clarity.microsoft.com)）
  - 提供元: [Microsoft](https://mcpnavi.jp/providers/microsoft/) / 提供形態: 自分で動かす / 認証方式: OAuth 2.0、APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [monkeyword](https://mcpnavi.jp/servers/monkeyword/) ― 日本語サイト向けの SEO、LLMO ツールキット。macOS、iOS、Windows のクライアントと n8n ノードを提供。（[リポジトリ](https://github.com/zine-inc/monkeyword)）
  - 提供元: [zine-inc](https://mcpnavi.jp/providers/zine-inc/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [NILTO MCP](https://mcpnavi.jp/servers/nilto-mcp/) ― ヘッドレス CMS「NILTO」のコンテンツの作成、編集、公開予約を AI エージェントから行う公式リモートサーバー。ベータ版で、無料のパーソナルプランを含む全プランで使え、1 日の書き込み回数はプランで異なる。（[公式サイト](https://www.nilto.com/ja/lp/mcp)）
  - 提供元: [フェンリル株式会社](https://mcpnavi.jp/providers/fenrir/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [note pro MCP(β)](https://mcpnavi.jp/servers/note-pro-mcp/) ― note pro の記事の下書き作成、マガジンの整理、過去記事の検索と書き換え、記事ごとの PV やスキ数の集計を AI エージェントから行う公式リモートサーバー。note pro の契約企業が追加料金なしで使えるベータ版。（[公式サイト](https://pro.lp-note.com/)）
  - 提供元: [note株式会社](https://mcpnavi.jp/providers/note/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Pro ai MCP](https://mcpnavi.jp/servers/pro-ai-mcp/) ― 広告制作 AI サービス Pro ai の画像生成と動画生成を AI エージェントから呼び出し、バナーや広告動画を作る公式リモートサーバー。Pro ai の利用者は追加料金なしで使える。（[公式サイト](https://dpro-gpt.kashika-20mile.com/)）
  - 提供元: [株式会社KASHIKA](https://mcpnavi.jp/providers/kashika/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Synapse MCP](https://mcpnavi.jp/servers/synapse-mcp/) ― Google 広告、Microsoft 広告、Meta 広告、Apple Search Ads、Rakuten RMS、Shopify、GA4、Microsoft Clarity、Search Console などのデータを AI エージェントから読み取り、許可した範囲内の広告や商品を編集するリモートサーバー。（[公式サイト](https://synapse-mcp.jp/)）
  - 提供元: [テルツ株式会社](https://mcpnavi.jp/providers/terz/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Tips MCP](https://mcpnavi.jp/servers/tips-mcp/) ― コンテンツ販売プラットフォーム Tips の記事を AI エージェントから作成・編集・公開し、販売状況や購入した記事を確認する公式リモートサーバー。接続時に Tips へのログインと許可が必要。（[公式サイト](https://tips.jp/)）
  - 提供元: [株式会社オリノス](https://mcpnavi.jp/providers/orinos/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月02日
- [TrendViewer MCP](https://mcpnavi.jp/servers/trendviewer-mcp/) ― EC モールの商品レビューを解析する TrendViewer の分析データ（観点別の好評率、不満点、購買動機など）を AI エージェントから作成、取得する公式リモートサーバー。無料の ALPHA プランでも使える。（[公式サイト](https://haldata.net/trendviewer-mcp/)）
  - 提供元: [HALDATA株式会社](https://mcpnavi.jp/providers/haldata/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [TVPulse MCP](https://mcpnavi.jp/servers/tvpulse-mcp/) ― TVPulse のテレビ放送データ（番組・CM の検索、チャンネル・番組の一覧など）を AI エージェントから検索する公式リモートサーバー。検索や一部の出力は MCP/API クレジットを使い、有料プランの契約が必要。（[公式サイト](https://tvpulse.io/)）
  - 提供元: [InfiniMind Japan株式会社](https://mcpnavi.jp/providers/infinimind-japan/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [アド.com MCP](https://mcpnavi.jp/servers/ad-com-mcp/) ― アド.com の広告データを AI エージェントから検索、分析し、AI Workspace で画像や動画、バナーを生成できる公式リモートサーバー。ベータ版で、期間中はアド.com の契約ユーザーに無償で提供されている。（[公式サイト](https://x-ad.com/product/)）
  - 提供元: [株式会社アドドットコム](https://mcpnavi.jp/providers/ad-com-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [ラッコキーワードMCP](https://mcpnavi.jp/servers/rakkokeyword-mcp/) ― キーワード調査ツール ラッコキーワードのデータを AI エージェントから取得し、記事構成や競合サイトの分析に使う公式リモートサーバー。有料プラン（月 660 円から）で使える。（[公式サイト](https://rakkokeyword.com/)）
  - 提供元: [ラッコ株式会社](https://mcpnavi.jp/providers/rakko/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [リテラ（BringRitera）](https://mcpnavi.jp/servers/bringritera/) ― SEO・LLMO 向けツール「リテラ（BringRitera）」のデータを AI エージェントから読み取り、分析、記事のリライト、レポート作成などに活用できるリモートサーバー。読み取り専用で、アドバンスプランで利用できます。（[公式サイト](https://ritera.bring-flower.com/)）
  - 提供元: [株式会社BringFlower](https://mcpnavi.jp/providers/bringflower/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [検索カルテ](https://mcpnavi.jp/servers/kensakukarte-mcp/) ― Search Console のデータから検索カルテが出す処方（どのページの何を直すか）を AI エージェントから読み、直し案を出し、公開後の点検し直しや対応状況の更新をする公式リモートサーバー。無料プランでも使え、Google アカウントでログインして接続する。（[公式サイト](https://kensakukarte.kotoformlabs.com/)）
  - 提供元: [KotoForm Labs](https://mcpnavi.jp/providers/kotoform-labs/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日

### <a name="japan-design"></a>デザイン

- [Canva MCP](https://mcpnavi.jp/servers/canva-mcp/) ― Canva のデザインの検索、作成、編集、書き出しを AI エージェントから行う Canva の公式リモートサーバー。Canva Free でも使えるが、ブランドテンプレートなど一部の操作には有料プランが必要。（[公式サイト](https://www.canva.com/)）
  - 提供元: [Canva Pty Ltd](https://mcpnavi.jp/providers/canva-pty-ltd/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Narrative MCP](https://mcpnavi.jp/servers/narrative-mcp/) ― ena（旧 Narrative）に登録した会社の配色、ロゴ、レイアウトを使って、AI エージェントからスライド資料を作成、修正する公式リモートサーバー。位置や色は会社のデザイン設定で決まり、利用は 1 人ごとの有料サブスクリプションで、7 日間の無料体験がある。（[公式サイト](https://makenarrative.com/)）
  - 提供元: [株式会社STELLA](https://mcpnavi.jp/providers/stella/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Simeji スタンプ超変換 MCP](https://mcpnavi.jp/servers/simeji-stamp-mcp/) ― キーボードアプリ Simeji のスタンプ超変換を AI エージェントから使い、日本語のキーワードに合うスタンプ画像を作ってローカルのフォルダに保存するサーバー。npx で起動し、開発者アカウントで取得した API キーが必要。リクエストは 1 ユーザーにつき 1 時間 30 回まで。（[公式サイト](https://api.simeji.me/static/wapplus/sj-mcp.html)）
  - 提供元: [バイドゥ株式会社](https://mcpnavi.jp/providers/baidu-japan/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月02日
- [SmartHR UI MCP Server](https://mcpnavi.jp/servers/smarthr-ui-mcp-server/) ― SmartHR UI のコンポーネント情報を AI エージェントに渡すサーバー。（[公式サイト](https://lumilinks.jp/)）
  - 提供元: [kgsi](https://mcpnavi.jp/providers/kgsi/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Stitch MCP](https://mcpnavi.jp/servers/google-stitch-mcp/) ― AI で UI デザインを作る Google の Stitch を AI エージェントから使うリモートサーバー。ベータ版。（[公式サイト](https://stitch.withgoogle.com/)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: URLで接続 / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月02日
- [SUZURI MCP](https://mcpnavi.jp/servers/suzuri-mcp/) ― SUZURI の商品検索、素材のアップロード、商品の作成、スキ！やフォローを AI エージェントから行う公式リモートサーバー。（[公式サイト](https://suzuri.jp/)）
  - 提供元: [GMOペパボ株式会社](https://mcpnavi.jp/providers/gmo-pepabo/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日

### <a name="japan-data-analytics"></a>データ分析

- [ALUZZA MARINE](https://mcpnavi.jp/servers/aluzza-marine-mcp/) ― 日本のヨットやボートの輸出入（2011〜2025 年、国ごとの数量と金額）、全国 239 か所の潮見表、港に近い気象台の過去の月ごとの天気を AI エージェントから読む公式リモートサーバー。読み取り専用で、料金はかからない試用版。（[公式サイト](https://marine.aluzza.jp/)）
  - 提供元: [Yamagishi Sync Lab](https://mcpnavi.jp/providers/yamagishi-sync-lab/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Amplitude MCP](https://mcpnavi.jp/servers/amplitude-mcp/) ― Amplitude のチャート、ダッシュボード、実験、コホートを AI エージェントから参照、作成し、分析クエリを実行する公式リモートサーバー。EU 向けのエンドポイントもある。（[公式サイト](https://amplitude.com/)）
  - 提供元: [Amplitude, Inc.](https://mcpnavi.jp/providers/amplitude-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0 / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Ask Japan](https://mcpnavi.jp/servers/ask-japan/) ― 日本の法人情報、インボイス登録、上場企業、郵便番号と住所を AI エージェントから調べ、日本国内での人手による作業、テイクアウトの注文、大阪の宿泊予約を依頼するリモートサーバー。データの照会は無料で、人手による作業は有料。（[公式サイト](https://askjapan.senpinai.com/)）
  - 提供元: [iHouse株式会社](https://mcpnavi.jp/providers/ihouse/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Cariot MCP Server](https://mcpnavi.jp/servers/cariot-mcp-server/) ― 車両管理サービス Cariot の日報、アルコールチェック結果、ドライバー、車両、リアルタイムの位置情報などを Cariot API 経由で AI エージェントから参照する公式サーバー。npx で手元に起動し、API アクセスキーとシークレット、または ID トークンで使う。（[公式サイト](https://www.cariot.jp/)）
  - 提供元: [株式会社キャリオット](https://mcpnavi.jp/providers/cariot/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [DIIIG Cloud Platform MCP](https://mcpnavi.jp/servers/diiig-cloud-platform-mcp/) ― DIIIG Cloud Platform に登録した独自の POI（店舗や施設などの地点情報）を AI エージェントから検索する公式リモートサーバー。API キーで接続し、月 300 リクエストまで無料。（[公式サイト](https://dcp.diiig.info/)）
  - 提供元: [株式会社DIIIG](https://mcpnavi.jp/providers/diiig/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [e-Stat MCP](https://mcpnavi.jp/servers/e-stat-mcp/) ― 政府統計の総合窓口 e-Stat の API で統計データとメタ情報を取得するサーバー。
  - 提供元: [n-3inc](https://mcpnavi.jp/providers/n-3inc/) / 提供形態: URLで接続 / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年09月19日
- [gBizINFO MCP](https://mcpnavi.jp/servers/gbizinfo-mcp/) ― 経済産業省の gBizINFO から法人の基本情報、財務、補助金、特許を検索するサーバー。（[公式サイト](https://profile.straydogman.com/works/public-data-mcp/)）
  - 提供元: [koizumikento](https://mcpnavi.jp/providers/koizumikento/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Google Analytics MCP](https://mcpnavi.jp/servers/google-analytics-mcp/) ― Google Analytics のレポートを取得する公式サーバー。（[リポジトリ](https://github.com/googleanalytics/google-analytics-mcp)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: 自分で動かす / 認証方式: OAuth 2.1、OAuth 2.0 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Google スプレッドシート MCP サーバー](https://mcpnavi.jp/servers/google-sheets-mcp/) ― Google スプレッドシートの表を AI エージェントから読み書きする Google の公式リモートサーバー。Google Cloud プロジェクトで MCP サービスと API を有効にし、OAuth クライアントを作って接続する。（[公式サイト](https://workspace.google.com/products/sheets/)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [HojinCheck](https://mcpnavi.jp/servers/hojincheck/) ― 日本の政府オープンデータを使った法人確認 API をリモートサーバーとして提供。（[公式サイト](https://hojincheck.com)）
  - 提供元: [ren-iwata](https://mcpnavi.jp/providers/ren-iwata/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Houjin Bangou MCP](https://mcpnavi.jp/servers/houjin-bangou-mcp/) ― 国税庁の公表データで、法人番号とインボイス（適格請求書発行事業者）の登録を照会、確認するサーバー。（[リポジトリ](https://github.com/SUGUKURU-CO-LTD/mcp-houjin-bangou)）
  - 提供元: [sugukuru co., ltd.](https://mcpnavi.jp/providers/sugukuru-co-ltd/) / 提供形態: URLで接続、自分で動かす / 認証方式: なし、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [J-Grants MCP Server](https://mcpnavi.jp/servers/j-grants-mcp-server/) ― デジタル庁が公開する補助金情報 (J-Grants) を検索する政府公式サーバー。（[リポジトリ](https://github.com/digital-go-jp/jgrants-mcp-server)）
  - 提供元: [デジタル庁](https://mcpnavi.jp/providers/digital-go-jp/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（官公庁） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [J-Grants MCP Server (非公式)](https://mcpnavi.jp/servers/j-grants-mcp-server-2/) ― デジタル庁が公開した補助金データを検索する非公式サーバー。（[リポジトリ](https://github.com/AiHacks22/jgrants-mcp-server)）
  - 提供元: [AiHacks22](https://mcpnavi.jp/providers/aihacks22/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [J-Quants API MCPサーバー](https://mcpnavi.jp/servers/j-quants-api-mcp/) ― J-Quants API の株価、財務、指数などの市場データを AI エージェントから取得する公式リモートサーバー。Free を含む全プランで使えるが、取得できるデータはプランによって異なる。（[公式サイト](https://jpx-jquants.com/)）
  - 提供元: [株式会社JPX総研](https://mcpnavi.jp/providers/jpx/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Business Tools](https://mcpnavi.jp/servers/jp-biz-tools-ossalt/) ― 日本の祝日、営業日の計算、和暦の変換、郵便番号と住所の正規化、法人番号の検索を AI エージェントから使えるリモートサーバー。内閣府・日本郵便・国税庁のデータを使い、認証なし・読み取り専用。（[公式サイト](https://biz.ossalt.jp/)）
  - 提供元: [Momonga](https://mcpnavi.jp/providers/momonga/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Japan Data MCP](https://mcpnavi.jp/servers/japan-data-mcp/) ― e-Stat 統計、法人番号 Web-API、不動産情報ライブラリ API を 1 つに統合したサーバー。約 1,700 市区町村に対応。（[公式サイト](https://datapopcorn.jp/japan-data-mcp/)）
  - 提供元: [Izyuusya](https://mcpnavi.jp/providers/izyuusya/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Japan Fuel Price MCP](https://mcpnavi.jp/servers/japan-fuel-price-mcp/) ― 経済産業省資源エネルギー庁のガソリン、軽油、灯油の小売価格を返すサーバー。（[リポジトリ](https://github.com/atushi1841/japan-fuel-price-mcp)）
  - 提供元: [atushi1841](https://mcpnavi.jp/providers/atushi1841/) / 提供形態: 自分で動かす / 認証方式: なし、APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Real Estate Intel MCP](https://mcpnavi.jp/servers/japan-real-estate-intel-mcp/) ― 日本の不動産投資、仲介、開発向けに、地価、人流、災害リスク、交通、商業施設、医療を横断分析するサーバー。（[リポジトリ](https://github.com/sugukurukabe/japan-real-estate-intel-mcp)）
  - 提供元: [sugukuru co., ltd.](https://mcpnavi.jp/providers/sugukuru-co-ltd/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [jgrants MCP](https://mcpnavi.jp/servers/jgrants-mcp/) ― 日本の補助金情報を検索するサーバー。（[公式サイト](https://tachibanayu24.com)）
  - 提供元: [tachibanayu24](https://mcpnavi.jp/providers/tachibanayu24/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Kokkai MCP Server](https://mcpnavi.jp/servers/kokkai-mcp-server/) ― 帝国議会と国会の会議録を検索するサーバー。（[リポジトリ](https://github.com/analekt/kokkai-mcp-server)）
  - 提供元: [analekt](https://mcpnavi.jp/providers/analekt/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Kollus MCP](https://mcpnavi.jp/servers/kollus-mcp/) ― 動画配信プラットフォーム Kollus の VOD コンテンツと統計を AI エージェントから照会し、ドキュメント・API 仕様・サンプルコードを検索できる公式リモートサーバー。Kollus VOD コンソールのアカウントで OAuth 認証する。Starter・Basic プラン、運営者権限、VOD API トークン未発行のアカウントでは VOD と統計の照会が制限される。（[公式サイト](https://catenoid.jp/service/kollus/)）
  - 提供元: [株式会社カテノイド](https://mcpnavi.jp/providers/catenoid-jp/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [KSP-POS 食品スーパー MCPサーバー（無償版）](https://mcpnavi.jp/servers/ksp-pos-food-supermarket-mcp/) ― 食品スーパーの POS データをもとにした商品ランキング、新商品ランキング、カテゴリ集計、購買指標を AI エージェントから取得する公式リモートサーバーの無償版。専用利用規約への同意と出典の表示が利用条件。（[公式サイト](https://www.ksp-sp.com/opencts/lp/mcp_f2guide/)）
  - 提供元: [株式会社KSP-SP](https://mcpnavi.jp/providers/ksp-sp/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [LOA MCP Server](https://mcpnavi.jp/servers/loa-mcp-server/) ― 住所 LOD を使い、日本の住所を検索してポリゴンやポイントの位置情報を返すローカルサーバー。（[リポジトリ](https://github.com/uedayou/loa-mcp-server)）
  - 提供元: [uedayou](https://mcpnavi.jp/providers/uedayou/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [MatrixFlow MCP](https://mcpnavi.jp/servers/matrixflow-mcp/) ― 未来予測 AI プラットフォーム MatrixFlow にデータを渡し、予測 AI を学習させ、予測結果を受け取る操作を AI エージェントから行える公式リモートサーバー。MatrixFlow のアカウントでログインして接続する。（[公式サイト](https://www.matrixflow.net/)）
  - 提供元: [株式会社MatrixFlow](https://mcpnavi.jp/providers/matrixflow/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [MLIT DATA PLATFORM MCP Server](https://mcpnavi.jp/servers/mlit-dpf-mcp/) ― 国土交通データプラットフォームのデータを、キーワード、範囲、属性の条件で AI エージェントから検索・取得するサーバー。アルファ版で、国土交通データプラットフォームの API キーが必要。（[公式サイト](https://data-platform.mlit.go.jp/)）
  - 提供元: [国土交通省](https://mcpnavi.jp/providers/mlit-go-jp/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（官公庁） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Moneytree MCP](https://mcpnavi.jp/servers/moneytree-mcp/) ― 資産管理サービス Moneytree に連携した口座、残高、取引明細、投資、光熱費のインサイトを AI エージェントから読み取る公式リモートサーバー。読み取り専用で資金移動はできず、法人口座のデータは対象外。（[公式サイト](https://getmoneytree.com/jp/app/mcp)）
  - 提供元: [マネーツリー株式会社](https://mcpnavi.jp/providers/moneytree/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Reinfolib MCP](https://mcpnavi.jp/servers/reinfolib-mcp/) ― 国土交通省の不動産情報ライブラリが公開する 37 の API を扱う非公式のサーバー。（[公式サイト](https://profile.straydogman.com/works/public-data-mcp/)）
  - 提供元: [koizumikento](https://mcpnavi.jp/providers/koizumikento/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Reshito MCP](https://mcpnavi.jp/servers/reshito-mcp/) ― 領収書スキャンアプリ Reshito に保存した経費の領収書を AI エージェントから読み取り専用で検索し、カテゴリ別・月別に集計する公式リモートサーバー。集計は Pro 機能で、追加料金はかからない。（[公式サイト](https://reshito.jp/)）
  - 提供元: [ベンステイ合同会社](https://mcpnavi.jp/providers/benstay/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [SateAIs MCPサーバー](https://mcpnavi.jp/servers/sateais-mcp/) ― 衛星データ解析 SateAIs の船舶検知、油流出検知、新築建物検知、時系列変化検知を AI エージェントから実行する公式リモートサーバー。SateAIs API はベータ版で、Free プランは月 500 クレジット。（[公式サイト](https://www.spcsft.com/)）
  - 提供元: [株式会社スペースシフト](https://mcpnavi.jp/providers/spaceshift/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [SORACOM Query MCP サーバー](https://mcpnavi.jp/servers/soracom-query-mcp/) ― SORACOM Query のスキーマを参照して SQL を実行し、Air for セルラーの利用状況や Harvest Data に保存した IoT データを AI エージェントから分析する公式リモートサーバー。MCP サーバー経由のクエリも SORACOM Query のプランのクエリ実行回数を消費する。（[公式サイト](https://users.soracom.io/ja-jp/tools/soracom-query-mcp-server/)）
  - 提供元: [株式会社ソラコム](https://mcpnavi.jp/providers/soracom/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [SSW Compass](https://mcpnavi.jp/servers/ssw-compass/) ― 特定技能の在留手続を一次資料に基づいて案内する MCP アプリ。10 言語に対応。（[公式サイト](https://mcp.ssw-compass.jp)）
  - 提供元: [sugukuru co., ltd.](https://mcpnavi.jp/providers/sugukuru-co-ltd/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [SSW Workforce Intel MCP](https://mcpnavi.jp/servers/ssw-workforce-intel-mcp/) ― e-Stat の公開データを使い、特定技能の外国人労働者に関する情報を返すサーバー。（[リポジトリ](https://github.com/SUGUKURU-CO-LTD/ssw-workforce-intel-mcp)）
  - 提供元: [sugukuru co., ltd.](https://mcpnavi.jp/providers/sugukuru-co-ltd/) / 提供形態: URLで接続、自分で動かす / 認証方式: なし、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [STRATA](https://mcpnavi.jp/servers/strata-b2a-mcp/) ― 求人、公共調達の入札、リコール、サイバーセキュリティの注意喚起、証券の開示書類、特許出願、法人登記、地震ハザードなどのデータを、AI エージェントから照会するリモートサーバー。料金は呼び出しごとの従量課金で、無料のツールもある。（[公式サイト](https://strata.andque.com/)）
  - 提供元: [株式会社andQ](https://mcpnavi.jp/providers/andq/) / 提供形態: URLで接続 / 認証方式: APIキー、なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: なし / 情報確認日: 2026年12月23日
- [tamawaru MCP](https://mcpnavi.jp/servers/tamawaru-mcp/) ― tamawaru の補助金、助成金データ 6,000 件以上を AI エージェントから検索するサーバー。（[リポジトリ](https://github.com/Shown06/tamawaru-mcp)）
  - 提供元: [Shown06](https://mcpnavi.jp/providers/shown06/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Tokyo Open Data MCP](https://mcpnavi.jp/servers/tokyo-open-data-mcp/) ― 東京都オープンデータを AI が正しく扱えるようにするサーバー。表記ゆれの吸収とデータ鮮度の警告に対応。（[リポジトリ](https://github.com/bitpackman/tokyo-opendata-mcp)）
  - 提供元: [bitpackman](https://mcpnavi.jp/providers/bitpackman/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Webull MCP Server](https://mcpnavi.jp/servers/webull-mcp-jp/) ― ウィブル証券の口座の残高・保有銘柄・注文、市場データ、ウォッチリストを AI エージェントから扱い、許可すれば日本株・米国株の取引指示も作れる公式サーバー。Webull が運営するリモートサーバー（OAuth）と、uvx で起動するローカルサーバー（App Key と App Secret）がある。（[公式サイト](https://developer.webull.co.jp/apis/home)）
  - 提供元: [ウィブル証券株式会社](https://mcpnavi.jp/providers/webull-securities-jp/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Woodstock MCP](https://mcpnavi.jp/servers/woodstock-mcp/) ― 米国株投資アプリ Woodstock の口座を AI エージェントにつなぎ、株価や財務データの取得、ポートフォリオの分析、米国株の売買注文を行う公式リモートサーバー。Woodstock の口座開設と、MCP エージェント取引に関する特則への同意が必要。（[公式サイト](https://woodstock.co/ja/mcp)）
  - 提供元: [Woodstock株式会社](https://mcpnavi.jp/providers/woodstock/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [WxTech Data API for AI Agents](https://mcpnavi.jp/servers/wxtech-data-api-mcp/) ― ウェザーニューズの気象データ（国内 1km メッシュの天気予報と体感予報、5km メッシュの世界天気予報）を AI エージェントから取得する公式リモートサーバー。ベータ版で、API キーが必要。60 日間無料のトライアルキーを申請できる。（[公式サイト](https://wxtech.weathernews.com/products/data/)）
  - 提供元: [株式会社ウェザーニューズ](https://mcpnavi.jp/providers/weathernews/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Yamagishi Sync Lab 時給と事業のリスク](https://mcpnavi.jp/servers/yamagishi-sync-lab-mcp/) ― 同じ仕事の時給を日本、米国、英国、ドイツ、フランスで比べた数と、日米の上場企業が挙げた事業のリスク 31 種類の順位と割合を、AI エージェントから読む公式リモートサーバー。読み取り専用で、料金はかからない試用版。（[公式サイト](https://www.aluzza.jp/)）
  - 提供元: [Yamagishi Sync Lab](https://mcpnavi.jp/providers/yamagishi-sync-lab/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [zaico MCP](https://mcpnavi.jp/servers/zaico-mcp/) ― 在庫管理システム zaico の在庫、入庫、出庫、取引先、受発注のデータを AI エージェントから確認・登録・更新する公式リモートサーバー。無料プランでは使えず、使える操作は契約プランとユーザーの権限で変わる。（[公式サイト](https://www.zaico.co.jp/2026/06/09/release_mcp/)）
  - 提供元: [株式会社ZAICO](https://mcpnavi.jp/providers/zaico/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月02日
- [ZENITH Code MCP](https://mcpnavi.jp/servers/zenith-code-mcp/) ― 日本株の財務データ・企業情報 API「ZENITH Code」の財務、配当、大株主、開示、経済指標、米国株の株価と配当を AI エージェントから調べる公式リモートサーバー。ツールはすべて読み取り専用で、API キーまたは OAuth で接続し、Free プランを含む全プランで使える。（[公式サイト](https://zenithcode.net/)）
  - 提供元: [株式会社Crabgrass](https://mcpnavi.jp/providers/crabgrass/) / 提供形態: URLで接続 / 認証方式: APIキー、OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [さざめきサーベイ](https://mcpnavi.jp/servers/sazameki-survey-mcp/) ― 匿名の社員アンケート さざめきサーベイの締め切った回の一覧と部署ごとの結果を AI エージェントから読み取る公式リモートサーバー。読み取り専用で、自由記述と一人ひとりの回答は含まない。フリープランを含むすべてのプランで使える。（[公式サイト](https://kamiforge.com/pulse.html)）
  - 提供元: [合同会社バウント](https://mcpnavi.jp/providers/vaunt-llc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [クビアカのいま](https://mcpnavi.jp/servers/kubiaka-now-mcp/) ― 特定外来生物クビアカツヤカミキリの市町村ごとの被害状況、新たに見つかった地域、奨励金や補助金を AI エージェントから読む公式リモートサーバー。登録不要の読み取り専用で、変更の差分と市町村ごとの詳しい資料を返すツールは、x402（Base の USDC）で支払う有料。（[公式サイト](https://kubiaka-now.com/)）
  - 提供元: [剪定屋空](https://mcpnavi.jp/providers/senteiyasora/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [シャフトコーチ MCP](https://mcpnavi.jp/servers/shaft-coach-mcp/) ― シャフトコーチの 65 メーカー、5,300 本超のゴルフシャフトのスペックを AI エージェントから検索、比較し、似たモデルや合うシャフトを探す公式リモートサーバー。認証不要の読み取り専用で、データは CC BY 4.0 で無料提供されている。（[公式サイト](https://golf.peaky.co.jp/)）
  - 提供元: [ピーキー株式会社](https://mcpnavi.jp/providers/peaky/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [ベストカレンダー 暦データ MCP サーバー](https://mcpnavi.jp/servers/bestcalendar-koyomi-mcp/) ― 旧暦・六曜・吉日・二十四節気・祝日・和暦・干支・日の出入りなど、1926〜2080 年の日本の暦データを AI エージェントから引ける公式リモートサーバー。無料で登録は要らず、1 つの接続元につき 1 日 3,000 回まで。（[公式サイト](https://bestcalendar.jp/)）
  - 提供元: [株式会社SATY](https://mcpnavi.jp/providers/saty/) / 提供形態: URLで接続 / 認証方式: なし、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [モゲチェックMCP](https://mcpnavi.jp/servers/mogecheck-mcp/) ― モゲチェックの住宅ローンランキング検索、借入可能額と借り換えメリットの簡易シミュレーションを AI エージェントから使う公式リモートサーバー。認証は不要。（[公式サイト](https://mogecheck.jp/)）
  - 提供元: [株式会社MFS](https://mcpnavi.jp/providers/mfs/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [ルールトレード MCP](https://mcpnavi.jp/servers/ruletrade-mcp/) ― 公開している機械的な売買ルールを日本株に当てはめ、移動平均乖離の該当銘柄、相場環境の判定、相場の言い伝え 50 本を 61 年分のデータで調べた結果を AI エージェントに返すリモートサーバー。無料・API キー不要で、データは 1 営業日遅れ。価格や財務値、売買の推奨は返しません。（[公式サイト](https://ruletrade.jp/)）
  - 提供元: [らいでぃん](https://mcpnavi.jp/providers/raiden-ruletrade/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [ロジクラ MCPサーバー](https://mcpnavi.jp/servers/logikura-mcp/) ― 在庫管理システム ロジクラの在庫確認や出荷予定の登録を AI エージェントから行う公式リモートサーバー。ログインした利用者の権限の範囲で動き、ベータ版として提供されている。（[公式サイト](https://logikura.jp/)）
  - 提供元: [株式会社ロジクラ](https://mcpnavi.jp/providers/logikura/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月02日
- [助成金 MCP](https://mcpnavi.jp/servers/jyoseikin-mcp/) ― 人材開発支援助成金の概算をシミュレーションするサーバー。（[リポジトリ](https://github.com/gonta223/jyoseikin-mcp)）
  - 提供元: [gonta223（Uravation）](https://mcpnavi.jp/providers/gonta223/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [行政手続データ分析 MCP Server](https://mcpnavi.jp/servers/administrative-procedures-mcp/) ― 行政手続の棚卸調査結果を自然言語で検索、集計するデジタル庁の公式サーバー。（[公式サイト](https://digital-gov.note.jp/n/n56aaf580bfb6)）
  - 提供元: [デジタル庁](https://mcpnavi.jp/providers/digital-go-jp/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（官公庁） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [補助金アンテナ MCP](https://mcpnavi.jp/servers/hojokin-antenna-mcp/) ― 日本の補助金と助成金を、終了した公募のアーカイブと例年の公募時期つきで検索するサーバー。（[リポジトリ](https://github.com/lazylog6-dev/hojokin-antenna-mcp)）
  - 提供元: [lazylog6-dev](https://mcpnavi.jp/providers/lazylog6-dev/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="japan-ai-ml"></a>AI・機械学習

- [avacast MCP](https://mcpnavi.jp/servers/avacast-mcp/) ― 写真から作ったアバターを API でリアルタイムに話させる avacast のアバター、声、会話セッション、利用状況、API キーを AI エージェントから扱う公式リモートサーバー。管理画面のアカウントで OAuth でログインし、組織のオーナーはすべて、メンバーは閲覧だけができる。（[公式サイト](https://avacast.jp/)）
  - 提供元: [シャノン合同会社](https://mcpnavi.jp/providers/shannon/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [mocoVoice MCP Server](https://mcpnavi.jp/servers/mocovoice-mcp-server/) ― 音声認識サービス「mocoVoice」で手元の音声、動画ファイルの書き起こしを始め、結果を AI エージェントから取得する公式ローカルサーバー。Docker で動かし、mocoVoice の API キーが要る。ベータ版で、書き起こしは API の利用料金として課金される。（[公式サイト](https://products.mocomoco.ai/mocoVoice-api)）
  - 提供元: [mocomoco株式会社](https://mcpnavi.jp/providers/mocomoco/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Sequential Thinking MCP Server](https://mcpnavi.jp/servers/sequential-thinking/) ― 段階的な思考をツールとして提供する参照実装。外部サービスには接続しない。（[リポジトリ](https://github.com/modelcontextprotocol/servers/tree/main/src/sequentialthinking)）
  - 提供元: [Anthropic (Model Context Protocol)](https://mcpnavi.jp/providers/anthropic-model-context-protocol/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="japan-productivity"></a>生産性

- [BOOKERS AI アシスタント連携（MCP）](https://mcpnavi.jp/servers/bookers-mcp/) ― 記事プラットフォーム BOOKERS の記事の下書き、編集、無料・有料での公開、ハッシュタグやキャンペーンの設定、買い目の登録を AI エージェントから行う公式リモートサーバー。ログインしたアカウントとして、許可した範囲で操作する。（[公式サイト](https://bookers.tech/lp/mcp/)）
  - 提供元: [BOOKERS株式会社](https://mcpnavi.jp/providers/bookers/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Google People API MCP サーバー](https://mcpnavi.jp/servers/google-people-mcp/) ― Google のユーザープロフィールの取得と、連絡先やディレクトリの検索を AI エージェントから行う Google の公式リモートサーバー。Google Cloud プロジェクトで People API を有効にし、OAuth クライアントを作って接続する。（[公式サイト](https://developers.google.com/people)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Google ToDo リスト MCP サーバー](https://mcpnavi.jp/servers/google-tasks-mcp/) ― Google ToDo リストのタスクを AI エージェントから読み書きする Google の公式リモートサーバー。Google Cloud プロジェクトで Tasks MCP のサービスを有効にし、OAuth クライアントを作って接続する。（[公式サイト](https://workspace.google.com/products/tasks/)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Google カレンダー MCP サーバー](https://mcpnavi.jp/servers/google-calendar-mcp/) ― Google カレンダーの予定を AI エージェントから読み書きする Google の公式リモートサーバー。Google Cloud プロジェクトで MCP サービスと API を有効にし、OAuth クライアントを作って接続する。（[公式サイト](https://workspace.google.com/products/calendar/)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Google スライド MCP サーバー](https://mcpnavi.jp/servers/google-slides-mcp/) ― Google スライドのプレゼンテーションを AI エージェントから読み書きする Google の公式リモートサーバー。Google Cloud プロジェクトで MCP サービスと API を有効にし、OAuth クライアントを作って接続する。（[公式サイト](https://workspace.google.com/products/slides/)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Google ドキュメント MCP サーバー](https://mcpnavi.jp/servers/google-docs-mcp/) ― Google ドキュメントの文書を AI エージェントから読み書きする Google の公式リモートサーバー。Google Cloud プロジェクトで MCP サービスと API を有効にし、OAuth クライアントを作って接続する。（[公式サイト](https://workspace.google.com/products/docs/)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Japan Holiday MCP](https://mcpnavi.jp/servers/japan-holiday-mcp/) ― 日本の祝日を提供するサーバー。（[リポジトリ](https://github.com/kakarsatoshi-bot/japan-holiday-mcp)）
  - 提供元: [kakarsatoshi-bot](https://mcpnavi.jp/providers/kakarsatoshi-bot/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Jicoo MCP Server](https://mcpnavi.jp/servers/jicoo-mcp/) ― Jicoo の予約、予約ページ、スケジュール、会議の記録と要約、Webhook を AI エージェントから参照、作成、更新する公式リモートサーバー。（[公式サイト](https://www.jicoo.com/)）
  - 提供元: [ジクー株式会社](https://mcpnavi.jp/providers/jicoo/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [JP Dates MCP](https://mcpnavi.jp/servers/jp-dates-mcp/) ― 日本の祝日と和暦を Claude に提供するサーバー。（[リポジトリ](https://github.com/h-kazuki-pixel/jp-dates-mcp-server)）
  - 提供元: [h-kazuki-pixel](https://mcpnavi.jp/providers/h-kazuki-pixel/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [MustDo MCP](https://mcpnavi.jp/servers/mustdo-mcp/) ― iPhone のアラーム付き TODO アプリ MustDo の TODO を、iCloud 上の同じレコードを通して AI エージェントから読み書きする公式リモートサーバー。MustDo の有料プランか無料トライアルが必要。（[公式サイト](https://ltng.jp/mustdo/ja)）
  - 提供元: [合同会社ライトニング](https://mcpnavi.jp/providers/lightning-llc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Notta MCP](https://mcpnavi.jp/servers/notta-mcp/) ― AI 文字起こしサービス「Notta」のノートと文字起こし結果を AI エージェントから一覧、表示し、手元の音声ファイルのアップロードやエクスポートのダウンロードもできる公式ローカルサーバー。npm で入れて動かし、ブラウザで Notta にログインして接続する。フリーを含む全プランで使える。（[公式サイト](https://www.notta.ai/)）
  - 提供元: [Notta株式会社](https://mcpnavi.jp/providers/notta/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月02日
- [Retro Game Gather MCP](https://mcpnavi.jp/servers/retro-game-gather-mcp/) ― Retro Game Gather のゲーム検索、マイライブラリ、プレイ記録の確認と追加を AI エージェントから行う公式リモートサーバー。無料の通常プランでも使えるが、1 日の利用上限と使える範囲はプランで異なる。（[公式サイト](https://retrogather.com/)）
  - 提供元: [Arcstella株式会社](https://mcpnavi.jp/providers/arcstella/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Time MCP Server](https://mcpnavi.jp/servers/time/) ― 現在時刻の取得とタイムゾーン変換を行う参照実装。（[リポジトリ](https://github.com/modelcontextprotocol/servers/tree/main/src/time)）
  - 提供元: [Anthropic (Model Context Protocol)](https://mcpnavi.jp/providers/anthropic-model-context-protocol/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [いぬねこ帳簿](https://mcpnavi.jp/servers/inuneko-chobo-mcp/) ― 犬猫の繁殖事業者向け帳簿 いぬねこ帳簿の交配の判定、期限、頭数などを、事業者の AI エージェントから読む公式リモートサーバー。出来事の記録は準備中で、今は読み取りだけ。（[公式サイト](https://inuneko-chobo.com/)）
  - 提供元: [合同会社SBGG](https://mcpnavi.jp/providers/sbgg/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [エキテン ネット予約 MCPサーバー](https://mcpnavi.jp/servers/ekiten-reservation-mcp/) ― 店舗情報サイト エキテンのネット予約（ジャンル取得、店舗検索、空き確認、予約登録、キャンセル）を AI エージェントから行う公式リモートサーバー。検索と空き確認はログインなしで使える。（[公式サイト](https://www.ekiten.jp/)）
  - 提供元: [GMOデザインワン株式会社](https://mcpnavi.jp/providers/gmo-design-one/) / 提供形態: URLで接続 / 認証方式: なし、OAuth 2.0 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [補助・助成.jp](https://mcpnavi.jp/servers/hojo-josei-jp/) ― 国の補助金と自治体・支援機関の制度を AI エージェントから検索し、公募要領のページを示して対象かどうかを確認し、公式の申請様式に記入するリモートサーバー。（[公式サイト](https://hojo-josei.jp/)）
  - 提供元: [合同会社ランダースブライト](https://mcpnavi.jp/providers/landhausbreit/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日

### <a name="japan-maps-location"></a>地図・位置情報

- [Ekigraph](https://mcpnavi.jp/servers/ekigraph/) ― 日本の鉄道駅の隣接グラフを返し、LLM を実際の路線構造に接地させるサーバー。（[公式サイト](https://yataro-fujinaga.github.io)）
  - 提供元: [yataro-fujinaga](https://mcpnavi.jp/providers/yataro-fujinaga/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年09月19日
- [Japan Address MCP](https://mcpnavi.jp/servers/japan-address-mcp/) ― 日本の住所を正規化するサーバー。（[リポジトリ](https://github.com/shinogw/japan-address-mcp)）
  - 提供元: [shinogw](https://mcpnavi.jp/providers/shinogw/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Transfer MCP](https://mcpnavi.jp/servers/japan-transfer-mcp/) ― ジョルダンの乗換案内のデータで、日本の駅やバス停の検索と経路検索を行うサーバー。（[リポジトリ](https://github.com/youseiushida/japan-transfer-mcp)）
  - 提供元: [youseiushida](https://mcpnavi.jp/providers/youseiushida/) / 提供形態: URLで接続、自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Transit MCP](https://mcpnavi.jp/servers/japan-transit-mcp/) ― 公開 Transit API で日本の経路検索を行う非公式サーバー。（[リポジトリ](https://github.com/Anchovy-s3/japan-transit-mcp)）
  - 提供元: [Anchovy-s3](https://mcpnavi.jp/providers/anchovy-s3/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Weather MCP (alchemy)](https://mcpnavi.jp/servers/japan-weather-mcp-alchemy/) ― OpenWeatherMap API で日本の天気情報を取得するローカルサーバー。（[リポジトリ](https://github.com/alchemy-1115/japan-weather-mcp)）
  - 提供元: [alchemy-1115](https://mcpnavi.jp/providers/alchemy-1115/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [JP Postal MCP](https://mcpnavi.jp/servers/jp-postal-mcp/) ― 日本の郵便番号と住所を相互変換するサーバー。公式データを同梱し、オフラインで動く。（[リポジトリ](https://github.com/h-kazuki-pixel/jp-postal-mcp-server)）
  - 提供元: [h-kazuki-pixel](https://mcpnavi.jp/providers/h-kazuki-pixel/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [jpzip MCP](https://mcpnavi.jp/servers/jpzip-mcp/) ― 日本の郵便番号を扱うサーバー。（[公式サイト](https://jpzip.nadai.dev)）
  - 提供元: [jpzip](https://mcpnavi.jp/providers/jpzip/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Maps Experience Agent Tools MCP](https://mcpnavi.jp/servers/google-maps-experience-agent-tools-mcp/) ― Google マップの場所、天気、大気質、花粉、ルートのデータを AI エージェントから取得する Google のリモートサーバー（旧称 Maps Grounding Lite）。Google Maps Platform の従量課金。（[公式サイト](https://developers.google.com/maps/ai/grounding-lite)）
  - 提供元: [Google](https://mcpnavi.jp/providers/google/) / 提供形態: URLで接続 / 認証方式: 不明 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [OlaHome](https://mcpnavi.jp/servers/olahome-mcp/) ― OlaHome に掲載された日本の賃貸、売買、投資、事業用の物件を AI エージェントから検索して詳細を読み、サービスの内容を確かめる公式リモートサーバー。サインイン不要の読み取り専用で、空室や予約はできない。（[公式サイト](https://olahome.jp/)）
  - 提供元: [MIA株式会社](https://mcpnavi.jp/providers/mia/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Transit MCP](https://mcpnavi.jp/servers/transit-mcp/) ― 日本の公共交通機関 API を経路検索と発車案内に使うサーバー。（[公式サイト](https://zenn.dev/barabara)）
  - 提供元: [br-to](https://mcpnavi.jp/providers/br-to/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [とくなび福岡 MCP](https://mcpnavi.jp/servers/tokunabi-fukuoka-mcp/) ― とくなび福岡に載る福岡のイベントやセールを、日付とエリアで AI エージェントから探す公式リモートサーバー。読み取り専用で、アカウントと API キーは要らない。（[公式サイト](https://www.i-fukuoka.jp/)）
  - 提供元: [株式会社イノベイド](https://mcpnavi.jp/providers/innovade/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [学童さがし](https://mcpnavi.jp/servers/gakudosagashi-mcp/) ― 東京、神奈川、埼玉、千葉の民間学童保育 1405 施設の預かり時間、送迎対象校、料金などを、各施設の公式情報をもとに AI エージェントから検索する公式リモートサーバー。ログイン不要の読み取り専用で、公表されていない料金は「要問合せ」で返す。（[公式サイト](https://gakudosagashi.jp/)）
  - 提供元: [アディティヤ・シン](https://mcpnavi.jp/providers/aditya-singh/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [駅すぱあと API MCPサーバー](https://mcpnavi.jp/servers/ekispert-api-mcp/) ― 駅すぱあと API の経路探索、運賃計算、範囲探索などを AI エージェントから使える公式リモートサーバー。駅すぱあと API のアクセスキーが必要で、90 日間無料の評価版キーを申し込める。（[公式サイト](https://api-info.ekispert.com/mcp/)）
  - 提供元: [株式会社ヴァル研究所](https://mcpnavi.jp/providers/val-laboratory/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日

### <a name="japan-media"></a>メディア

- [AivisSpeech MCP](https://mcpnavi.jp/servers/aivisspeech-mcp/) ― 日本語音声合成エンジン AivisSpeech を AI エージェントから使うサーバー。（[公式サイト](https://shinshin86.com)）
  - 提供元: [shinshin86](https://mcpnavi.jp/providers/shinshin86/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Conte de Fées MCP](https://mcpnavi.jp/servers/conte-de-f-es-mcp/) ― こんとどぅふぇのフリー BGM と効果音を検索して使えるサーバー。（[リポジトリ](https://github.com/HiLi1021/conte-de-fees-mcp)）
  - 提供元: [HiLi1021](https://mcpnavi.jp/providers/hili1021/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: あり / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [ElevenLabs MCP](https://mcpnavi.jp/servers/elevenlabs-mcp/) ― ElevenLabs のエージェント、音声合成、画像と動画の生成を扱う公式のリモートサーバー。（[公式サイト](https://elevenlabs.io/docs/eleven-agents/operate/hosted-mcp)）
  - 提供元: [ElevenLabs](https://mcpnavi.jp/providers/elevenlabs/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [YukkuriGen](https://mcpnavi.jp/servers/yukkurigen-mcp/) ― AI エージェントが書いた台本から、ゆっくり解説・ずんだもん解説の動画を作り、音声・字幕・立ち絵をつけて MP4 で返す公式リモートサーバー。接続と台本づくりは無料で、MP4 の書き出しにはクレジットパックか有料プランが必要（動画 1 分につき 1 クレジット）。（[公式サイト](https://yukkurigen.com/)）
  - 提供元: [Finady Inc.](https://mcpnavi.jp/providers/finady-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [トゥーンエル](https://mcpnavi.jp/servers/tooneru-mcp/) ― 縦読み漫画メディア トゥーンエルの作品を AI エージェントから探し、公開中の話の本文、用語集、新しい話の一覧を読む公式リモートサーバー。無料で登録も鍵も要らない読み取り専用。（[公式サイト](https://tooneru.com/)）
  - 提供元: [H株式会社](https://mcpnavi.jp/providers/h/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日

### <a name="japan-infrastructure"></a>インフラ・IaC

- [IceShore](https://mcpnavi.jp/servers/iceshore/) ― Terraform などの IaC や業務資料を読んだ AI エージェントが、システムの構成図と、誰がどの業務で使うかの情報を IceShore に書き込み、読み出すリモートサーバー。（[公式サイト](https://iceshore.ai/ja/)）
  - 提供元: [株式会社ラウンチャーズ](https://mcpnavi.jp/providers/launchers/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: あり / 日本語ドキュメント: あり / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Pagoda MCP Server](https://mcpnavi.jp/servers/pagoda-mcp-server/) ― DMM の Pagoda 基盤を AI エージェントから操作する DMM のサーバー。（[リポジトリ](https://github.com/dmm-com/mcp-pagoda)）
  - 提供元: [合同会社DMM.com](https://mcpnavi.jp/providers/dmm-com/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: あり / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日

## <a name="others"></a>そのほかのサービス

### <a name="others-dev-tools"></a>開発ツール

- [21st MCP](https://mcpnavi.jp/servers/21st-mcp/) ― 21st の React コンポーネント（12,000 以上）を AI エージェントから検索し、プロジェクトに入れるためのリモートサーバー。旧称 Magic MCP。検索は無料で、取得と生成は有料。（[公式サイト](https://21st.dev/mcp)）
  - 提供元: [21st Labs Inc.](https://mcpnavi.jp/providers/21st-labs-inc/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Agent Device](https://mcpnavi.jp/servers/agent-device/) ― モバイル、Web、TV、デスクトップのアプリを実機やシミュレーターで AI エージェントから操作するサーバー。npm で入れた agent-device の agent-device mcp で動かす。（[公式サイト](https://agent-device.dev/)）
  - 提供元: [Callstack.io spółka z ograniczoną odpowiedzialnością](https://mcpnavi.jp/providers/callstackio-spoka-z-ograniczona-odpowiedzialnoscia/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [AgentLink](https://mcpnavi.jp/servers/agentlink/) ― タイムアウトした注文を再実行してよいか、見積のどれが条件を満たすか、作業の引き継ぎに漏れがないかなどを、渡した記録をもとに AI エージェントから確認するリモートサーバー。認証は不要で、試験提供中。（[公式サイト](https://agentlink.agenttrustgate.com/)）
  - 提供元: [Gareth Price](https://mcpnavi.jp/providers/gareth-price/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月24日
- [AMED Research DB](https://mcpnavi.jp/servers/amed-research-db/) ― AMED の研究開発プロジェクト約 3,800 件を REST API と MCP で提供。（[リポジトリ](https://github.com/inutano/amed-research-db)）
  - 提供元: [inutano](https://mcpnavi.jp/providers/inutano/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Auth0 MCP Server](https://mcpnavi.jp/servers/auth0-mcp-server/) ― Auth0 テナントのアプリケーション、API、ログなどを AI エージェントから管理するためのローカルサーバー。ベータ版。（[公式サイト](https://auth0.com/docs/get-started/auth0-mcp-server)）
  - 提供元: [Okta](https://mcpnavi.jp/providers/okta/) / 提供形態: 自分で動かす / 認証方式: OAuth 2.0 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [BrowserTools MCP](https://mcpnavi.jp/servers/browser-tools-mcp/) ― ログイン済みの Chrome からコンソール出力、ネットワーク通信、スクリーンショット、Lighthouse の監査結果を AI エージェントに渡すサーバー。Chrome 拡張機能と組み合わせて使う。（[公式サイト](https://browsertools.agentdesk.ai/)）
  - 提供元: [AgentDesk](https://mcpnavi.jp/providers/agentdesk/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Buildkite MCP server](https://mcpnavi.jp/servers/buildkite-mcp-server/) ― Buildkite のパイプライン、ビルド、ジョブ、ログ、テスト結果を AI エージェントから扱う公式サーバー。リモートサーバーには読み取り専用のエンドポイントもあり、開発中のためツールが変わることがある。（[公式サイト](https://buildkite.com/)）
  - 提供元: [Buildkite Pty Ltd](https://mcpnavi.jp/providers/buildkite-pty-ltd/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [CAP MCP Server](https://mcpnavi.jp/servers/sap-cap-mcp-server/) ― SAP Cloud Application Programming Model（CAP）のドキュメントとプロジェクトの CDS モデルを AI エージェントから検索するためのローカルサーバー。（[公式サイト](https://cap.cloud.sap/docs)）
  - 提供元: [SAP SE](https://mcpnavi.jp/providers/sap-se/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Claude Context](https://mcpnavi.jp/servers/claude-context/) ― コードベースをベクトルデータベース（Milvus または Zilliz Cloud）に索引し、AI エージェントが意味でコードを検索できるようにするサーバー。埋め込みに OpenAI などの API キーを使う。（[公式サイト](https://github.com/zilliztech/claude-context)）
  - 提供元: [Zilliz Inc.](https://mcpnavi.jp/providers/zilliz-inc/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Clerk MCP Server](https://mcpnavi.jp/servers/clerk-mcp-server/) ― Clerk のアプリケーション、ユーザー、組織を AI エージェントから作成、設定するための公式リモートサーバー。SDK のコード例を返すツールもある。（[公式サイト](https://clerk.com/docs/guides/ai/mcp/clerk-mcp-server)）
  - 提供元: [Clerk, Inc.](https://mcpnavi.jp/providers/clerk-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Contentful MCP Server](https://mcpnavi.jp/servers/contentful-mcp-server/) ― Contentful の Content Management API を通して、エントリー、アセット、コンテンツタイプなどを AI エージェントから操作する公式ローカルサーバー。（[公式サイト](https://github.com/contentful/contentful-mcp-server)）
  - 提供元: [Contentful GmbH](https://mcpnavi.jp/providers/contentful-gmbh/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Convex MCP Server](https://mcpnavi.jp/servers/convex-mcp-server/) ― Convex のテーブル、関数、ログを AI エージェントから扱う Convex の公式ローカルサーバー。初期設定では本番デプロイメントには触れない。（[公式サイト](https://docs.convex.dev/ai/convex-mcp-server)）
  - 提供元: [Convex, Inc.](https://mcpnavi.jp/providers/convex-inc/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [DBHub](https://mcpnavi.jp/servers/dbhub/) ― PostgreSQL、MySQL、SQL Server、Oracle、SQLite などのデータベースに 1 つのサーバーで接続し、SQL の実行やスキーマの検索を AI エージェントから行うローカルサーバー。（[公式サイト](https://dbhub.ai/)）
  - 提供元: [Bytebase, LLC](https://mcpnavi.jp/providers/bytebase-llc/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [EDINET MCP (reanimatedead)](https://mcpnavi.jp/servers/edinet-mcp-reanimatedead/) ― 上場約 3,600 社の財務諸表を英語に正規化して返すサーバー。（[リポジトリ](https://github.com/reanimatedead/edinet-mcp)）
  - 提供元: [reanimatedead（日本在住）](https://mcpnavi.jp/providers/reanimatedead/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Expo MCP](https://mcpnavi.jp/servers/expo-mcp/) ― Expo のドキュメント、EAS のビルドとワークフロー、ストアのフィードバック、クラウドシミュレーターを AI エージェントから扱う公式リモートサーバー。ドキュメント検索には有料プランが必要。（[公式サイト](https://expo.dev/)）
  - 提供元: [650 Industries, Inc.](https://mcpnavi.jp/providers/650-industries-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [FastAPI MCP](https://mcpnavi.jp/servers/fastapi-mcp/) ― FastAPI のエンドポイントをそのまま MCP ツールとして公開するライブラリ。認証にも対応。（[公式サイト](https://fastapi-mcp.tadata.com/)）
  - 提供元: [tadata-org](https://mcpnavi.jp/providers/tadata-org/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Figma Context MCP](https://mcpnavi.jp/servers/figma-context-mcp/) ― Figma のレイアウト情報をコーディングエージェントに渡すサーバー。（[公式サイト](https://www.framelink.ai/)）
  - 提供元: [GLips](https://mcpnavi.jp/providers/glips/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [GitLab MCP (zereight)](https://mcpnavi.jp/servers/zereight-gitlab-mcp/) ― GitLab のプロジェクト、マージリクエスト、イシュー、パイプライン、Wiki を AI エージェントから扱うコミュニティ製サーバー。npx で動かし、GitLab の個人アクセストークンか OAuth で接続する。（[公式サイト](https://zereight.github.io/gitlab-mcp/)）
  - 提供元: [zereight](https://mcpnavi.jp/providers/zereight/) / 提供形態: 自分で動かす / 認証方式: APIキー、OAuth 2.0 / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Godot MCP](https://mcpnavi.jp/servers/godot-mcp/) ― Godot エンジンの起動、プロジェクトの実行、デバッグ出力の取得、シーンの編集を AI エージェントから行うコミュニティ製ローカルサーバー。（[公式サイト](https://github.com/Coding-Solo/godot-mcp)）
  - 提供元: [Coding-Solo](https://mcpnavi.jp/providers/coding-solo/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Number MCP](https://mcpnavi.jp/servers/japan-number-mcp/) ― 漢数字と大字 (法律上の正式な数字) を変換するサーバー。（[リポジトリ](https://github.com/nagarex/japan-number-mcp)）
  - 提供元: [nagarex](https://mcpnavi.jp/providers/nagarex/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Laravel Boost](https://mcpnavi.jp/servers/laravel-boost/) ― Laravel アプリの構成、データベース、ログ、エラーを読み、Laravel のドキュメントを検索する公式ローカルサーバー。composer でプロジェクトに入れ、php artisan boost:mcp で動かす。（[公式サイト](https://laravel.com/docs/13.x/boost)）
  - 提供元: [Laravel Holdings Inc.](https://mcpnavi.jp/providers/laravel-holdings-inc/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [LaunchDarkly MCP Server](https://mcpnavi.jp/servers/launchdarkly-mcp/) ― LaunchDarkly のフィーチャーフラグや実験を AI エージェントから作成、更新するための公式サーバー。リモートサーバーとローカル版がある。リモートサーバーは EU とフェデラル環境では使えない。（[公式サイト](https://launchdarkly.com/docs/home/getting-started/mcp-hosted)）
  - 提供元: [Catamorphic Co.](https://mcpnavi.jp/providers/catamorphic-co/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Mirai Style Checker](https://mcpnavi.jp/servers/mirai-style-checker/) ― 日本語の文章スタイルを検査するサーバー。（[公式サイト](https://megumirai.com)）
  - 提供元: [Mirai Logic Design](https://mcpnavi.jp/providers/mirai-logic-design/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [MobileBuildMCP (XcodeBuildMCP)](https://mcpnavi.jp/servers/mobilebuildmcp/) ― iOS と macOS のプロジェクトのビルド、シミュレーターでの実行、テストを AI エージェントから行うサーバー。macOS 14.5 以降と Xcode 16 以降が必要で、npx で動かす。（[公式サイト](https://github.com/getsentry/MobileBuildMCP)）
  - 提供元: [Sentry](https://mcpnavi.jp/providers/sentry/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Next.js DevTools MCP](https://mcpnavi.jp/servers/next-devtools-mcp/) ― 開発中の Next.js アプリのエラー、ルート、ログ、コンパイルの問題を AI エージェントから読む公式サーバー。Next.js 16 以降の開発サーバーが持つ /_next/mcp に npx で動かすサーバーから接続する。（[公式サイト](https://nextjs.org/)）
  - 提供元: [Vercel](https://mcpnavi.jp/providers/vercel/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Nightlife MCP](https://mcpnavi.jp/servers/nightlife-mcp/) ― 東京を中心に、イベント、会場、出演者を検索するナイトライフのサーバー。（[リポジトリ](https://github.com/alcylu/nightlife-mcp)）
  - 提供元: [alcylu](https://mcpnavi.jp/providers/alcylu/) / 提供形態: URLで接続、自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [Nuxt MCP](https://mcpnavi.jp/servers/nuxt-mcp/) ― Nuxt のドキュメント、ブログ、モジュール、デプロイ先、変更履歴を AI エージェントから読む公式リモートサーバー。認証は不要。（[公式サイト](https://nuxt.com/)）
  - 提供元: [Nuxt](https://mcpnavi.jp/providers/nuxt/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Pipedream MCP](https://mcpnavi.jp/servers/pipedream-mcp/) ― 3,000 以上の API のツールを AI エージェントに提供する Pipedream の公式リモートサーバー。開発者が自社アプリに組み込む形で使い、利用者のアカウント接続は Pipedream が扱う。（[公式サイト](https://pipedream.com/docs/connect/mcp/developers)）
  - 提供元: [Pipedream, LLC](https://mcpnavi.jp/providers/pipedream-llc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Postman MCP server](https://mcpnavi.jp/servers/postman-mcp-server/) ― Postman のワークスペース、コレクション、API 仕様、モック、環境を AI エージェントから扱う公式サーバー。リモートサーバー（米国と EU）と npx で動かすローカル版があり、EU のリモートサーバーは API キーのみ。（[公式サイト](https://www.postman.com/product/mcp-server/)）
  - 提供元: [Postman, Inc.](https://mcpnavi.jp/providers/postman-inc/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Prisma MCP Server](https://mcpnavi.jp/servers/prisma-mcp/) ― Prisma Postgres のデータベース、Prisma Compute のデプロイ、Object Storage を AI エージェントから管理する Prisma のリモートサーバー。Prisma Console のアカウントで認証する。（[公式サイト](https://www.prisma.io/docs/ai/tools/mcp-server)）
  - 提供元: [Prisma Data, Inc](https://mcpnavi.jp/providers/prisma-data-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月02日
- [Rakuten MCP](https://mcpnavi.jp/servers/rakuten-mcp/) ― 楽天ウェブサービス API の読み取り専用ツール 27 個を提供するサーバー。楽天市場、Books、Travel、Recipe、Kobo、GORA に対応。（[公式サイト](https://www.npmjs.com/package/rakuten-mcp)）
  - 提供元: [mrslbt](https://mcpnavi.jp/providers/mrslbt/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [SandBase](https://mcpnavi.jp/servers/sandbase/) ― AI モデル、データ API、サンドボックス、エージェントを 1 つの API キーで検索し、実行するリモートサーバー。料金は従量課金で、1 日 100 回まで無料で呼び出せる。（[公式サイト](https://www.sandbase.ai/)）
  - 提供元: [AXIOMCLOUD PTE. LTD.](https://mcpnavi.jp/providers/axiomcloud-pte-ltd/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Sanity MCP Server](https://mcpnavi.jp/servers/sanity-mcp/) ― Sanity のドキュメントに GROQ で問い合わせ、リリースやドキュメントの変更、スキーマのデプロイを AI エージェントから行う公式リモートサーバー。（[公式サイト](https://www.sanity.io/docs/compute-and-ai/mcp-server)）
  - 提供元: [Sanity US Inc.](https://mcpnavi.jp/providers/sanity-us-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [SAP Fiori MCP Server](https://mcpnavi.jp/servers/sap-fiori-mcp-server/) ― SAP Fiori アプリの作成と変更を AI エージェントから行うためのローカルサーバー。SAP Fiori tools（open-ux-tools）の一部として公開されている。（[公式サイト](https://github.com/SAP/open-ux-tools/tree/main/packages/fiori-mcp-server)）
  - 提供元: [SAP SE](https://mcpnavi.jp/providers/sap-se/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月02日
- [Serena](https://mcpnavi.jp/servers/serena/) ― コードの意味検索と編集を提供する MCP ツールキット。言語サーバーを裏で使う。（[公式サイト](https://oraios.github.io/serena)）
  - 提供元: [oraios](https://mcpnavi.jp/providers/oraios/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: なし / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [shadcn MCP](https://mcpnavi.jp/servers/shadcn-mcp/) ― shadcn/ui などのコンポーネントレジストリを AI エージェントから閲覧、検索し、プロジェクトに追加する公式サーバー。npx shadcn@latest mcp で動かす。（[公式サイト](https://ui.shadcn.com/)）
  - 提供元: [shadcn](https://mcpnavi.jp/providers/shadcn/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Shopify Dev MCP](https://mcpnavi.jp/servers/shopify-dev-mcp/) ― Shopify の開発者向けドキュメントや API スキーマを AI エージェントから参照する Shopify の公式ローカルサーバー。認証は不要だが、オプトアウトしない限り利用データを送信する。（[公式サイト](https://shopify.dev/)）
  - 提供元: [Shopify Inc.](https://mcpnavi.jp/providers/shopify-inc/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [SKEIN](https://mcpnavi.jp/servers/skein/) ― 人と AI エージェントが同じタスクを共有するタスク管理ツール SKEIN で、AI エージェントがタスクを作成し、着手できるものを受け取り、依存関係やコメントを記録するサーバー。クラウド版のほか、自社サーバーでも動かせる。（[公式サイト](https://skein.net/)）
  - 提供元: [SEBO - FZCO](https://mcpnavi.jp/providers/sebo-fzco/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月24日
- [Socket MCP](https://mcpnavi.jp/servers/socket-mcp/) ― npm、PyPI、Maven などのパッケージの依存関係を Socket のセキュリティスコアで調べるための公式サーバー。リモートサーバーに OAuth でサインインして使う。（[公式サイト](https://github.com/SocketDev/socket-mcp)）
  - 提供元: [Socket](https://mcpnavi.jp/providers/socket/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Storybook MCP](https://mcpnavi.jp/servers/storybook-mcp/) ― Storybook のストーリー、コンポーネントのドキュメント、テストを AI エージェントから使う公式サーバー。アドオン @storybook/addon-mcp を入れると、起動中の Storybook の /mcp で動く。（[公式サイト](https://storybook.js.org/)）
  - 提供元: [Storybook](https://mcpnavi.jp/providers/storybook/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Svelte MCP](https://mcpnavi.jp/servers/svelte-mcp/) ― Svelte と SvelteKit の公式ドキュメントと、Svelte コードの静的解析を AI エージェントから使う公式サーバー。認証なしのリモートサーバーと、npx で動かすローカル版がある。（[公式サイト](https://svelte.dev/)）
  - 提供元: [Svelte](https://mcpnavi.jp/providers/svelte/) / 提供形態: URLで接続、自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Taskmaster](https://mcpnavi.jp/servers/taskmaster-ai/) ― 要件定義書（PRD）からタスクを作り、依存関係と進み具合を管理する AI 開発向けのタスク管理サーバー。タスクの生成には LLM プロバイダーの API キーが必要。（[公式サイト](https://tryhamster.com/docs/taskmaster)）
  - 提供元: [eyaltoledano](https://mcpnavi.jp/providers/eyaltoledano/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [TDNET Disclosure MCP](https://mcpnavi.jp/servers/tdnet-disclosure-mcp/) ― 東京証券取引所の適時開示 (TDNET) から、決算、配当、M&A、自社株買いを取得するサーバー。（[リポジトリ](https://github.com/ajtgjmdjp/tdnet-disclosure-mcp)）
  - 提供元: [ajtgjmdjp](https://mcpnavi.jp/providers/ajtgjmdjp/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Terraform MCP Server](https://mcpnavi.jp/servers/terraform-mcp-server/) ― Terraform Registry のプロバイダーとモジュールのドキュメントを検索する公式サーバー。（[リポジトリ](https://github.com/hashicorp/terraform-mcp-server)）
  - 提供元: [HashiCorp](https://mcpnavi.jp/providers/hashicorp/) / 提供形態: URLで接続、自分で動かす / 認証方式: なし、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [UI5 MCP Server](https://mcpnavi.jp/servers/ui5-mcp-server/) ― UI5 アプリ開発を助けるローカルサーバー。API リファレンスの参照、プロジェクト情報の取得、UI5 Linter の実行などを AI エージェントから行う。（[公式サイト](https://github.com/UI5/mcp-server)）
  - 提供元: [SAP SE](https://mcpnavi.jp/providers/sap-se/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Vercel MCP](https://mcpnavi.jp/servers/vercel-mcp/) ― Vercel のドキュメント検索、プロジェクトとデプロイの管理、デプロイログ、Web Analytics を AI エージェントから扱う公式リモートサーバー。全プランで使える。（[公式サイト](https://vercel.com/)）
  - 提供元: [Vercel](https://mcpnavi.jp/providers/vercel/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Wix MCP](https://mcpnavi.jp/servers/wix-mcp/) ― Wix のドキュメント検索、コード作成、サイトへの API 呼び出し、サイトとアカウントの管理を AI エージェントから行う Wix の公式リモートサーバー。（[公式サイト](https://www.wix.com/)）
  - 提供元: [Wix.com Ltd.](https://mcpnavi.jp/providers/wixcom-ltd/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [X Docs MCP](https://mcpnavi.jp/servers/x-docs-mcp/) ― X 開発者ドキュメントを AI エージェントから検索し、ページの内容を読むための公式リモートサーバー。（[公式サイト](https://docs.x.com/tools/mcp)）
  - 提供元: [X](https://mcpnavi.jp/providers/x/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="others-version-control"></a>バージョン管理

- [GitGuardian MCP Server](https://mcpnavi.jp/servers/gitguardian-mcp/) ― GitGuardian が検出したシークレット漏えいのインシデントを AI エージェントから調べ、対応するための公式サーバー。リモートサーバー（米国と EU）とローカル版がある。（[公式サイト](https://github.com/GitGuardian/ggmcp)）
  - 提供元: [GitGuardian](https://mcpnavi.jp/providers/gitguardian/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [GitMCP](https://mcpnavi.jp/servers/gitmcp/) ― 任意の GitHub リポジトリを対象にした無料のリモートサーバー。コードの幻覚を減らす。（[公式サイト](https://gitmcp.io)）
  - 提供元: [idosal](https://mcpnavi.jp/providers/idosal/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="others-databases"></a>データベース

- [Airtable MCP Server](https://mcpnavi.jp/servers/airtable-mcp-server/) ― Airtable のベース、テーブル、レコードを扱うサーバー。（[公式サイト](https://www.npmjs.com/package/airtable-mcp-server)）
  - 提供元: [domdomegg](https://mcpnavi.jp/providers/domdomegg/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Airtable MCP サーバー](https://mcpnavi.jp/servers/airtable-mcp-official/) ― Airtable のレコードの検索、作成、更新や、ベース、インターフェース、フォームの作成を AI エージェントから行う Airtable の公式リモートサーバー。すべてのプランで使える。（[公式サイト](https://www.airtable.com/)）
  - 提供元: [Formagrid Inc](https://mcpnavi.jp/providers/formagrid-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Chroma MCP](https://mcpnavi.jp/servers/chroma-mcp/) ― Chroma のベクトル検索をエージェントに提供するサーバー。（[リポジトリ](https://github.com/chroma-core/chroma-mcp)）
  - 提供元: [Chroma](https://mcpnavi.jp/providers/chroma/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Couchbase MCP Server](https://mcpnavi.jp/servers/couchbase-mcp-server/) ― Couchbase のクラスター（Capella または自前）に接続し、クラスターの状態、スキーマ、クエリを AI エージェントから扱う Couchbase の公式セルフホスト型サーバー。読み取り専用モードがある。（[公式サイト](https://docs.couchbase.com/mcp-server/current/reference/common-overview.html)）
  - 提供元: [Couchbase, Inc.](https://mcpnavi.jp/providers/couchbase-inc/) / 提供形態: 自分で動かす / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [dbt MCP server](https://mcpnavi.jp/servers/dbt-mcp/) ― dbt プロジェクトのメタデータ、Semantic Layer、SQL、dbt platform の API を AI エージェントから使う dbt Labs の公式サーバー。手元で動かす版と、dbt platform 上のリモート版がある。（[公式サイト](https://docs.getdbt.com/docs/dbt-ai/about-mcp)）
  - 提供元: [dbt Labs, LLC](https://mcpnavi.jp/providers/dbt-labs-llc/) / 提供形態: 自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Excel MCP Server](https://mcpnavi.jp/servers/excel-mcp-server/) ― Excel ファイルを読み書きし、数式やグラフを扱うサーバー。（[公式サイト](https://excelmcpserver.com)）
  - 提供元: [haris-musa](https://mcpnavi.jp/providers/haris-musa/) / 提供形態: 自分で動かす / 認証方式: なし、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Graphiti MCP Server](https://mcpnavi.jp/servers/graphiti-mcp-server/) ― 時間の経過で変わる知識グラフを Graphiti で作り、AI エージェントの記憶として読み書きするための参考実装のサーバー。Docker Compose で動かす。（[公式サイト](https://help.getzep.com/graphiti)）
  - 提供元: [Zep Software, Inc.](https://mcpnavi.jp/providers/zep-software-inc/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [MCP Server for Milvus](https://mcpnavi.jp/servers/milvus-mcp/) ― ベクトルデータベース Milvus のコレクション操作とベクトル検索を AI エージェントから行う Zilliz の公式サーバー。リポジトリを取得して手元で起動する。（[公式サイト](https://github.com/zilliztech/mcp-server-milvus)）
  - 提供元: [Zilliz Inc.](https://mcpnavi.jp/providers/zilliz-inc/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [MCP Server for MySQL (benborla)](https://mcpnavi.jp/servers/mcp-server-mysql-benborla/) ― MySQL データベースのスキーマ参照と SQL の実行を AI エージェントから行うコミュニティ製サーバー。（[公式サイト](https://github.com/benborla/mcp-server-mysql)）
  - 提供元: [benborla](https://mcpnavi.jp/providers/benborla/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [MotherDuck MCP](https://mcpnavi.jp/servers/motherduck-mcp/) ― DuckDB と MotherDuck に対して SQL を実行するサーバー。（[リポジトリ](https://github.com/motherduckdb/mcp-server-motherduck)）
  - 提供元: [MotherDuck](https://mcpnavi.jp/providers/motherduck/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [MySQL MCP Server (designcomputer)](https://mcpnavi.jp/servers/mysql-mcp-server-designcomputer/) ― MySQL データベースのテーブル一覧、データ参照、SQL の実行を AI エージェントから行うコミュニティ製サーバー。（[公式サイト](https://github.com/designcomputer/mysql_mcp_server)）
  - 提供元: [designcomputer](https://mcpnavi.jp/providers/designcomputer/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Neo4j MCP](https://mcpnavi.jp/servers/neo4j-mcp/) ― Neo4j のグラフデータベースに Cypher クエリを実行する Neo4j の公式サーバー。Aura、Neo4j Desktop、自前のサーバーで使え、APOC プラグインが必要。（[公式サイト](https://neo4j.com/docs/mcp/current/)）
  - 提供元: [Neo4j, Inc.](https://mcpnavi.jp/providers/neo4j-inc/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Neon MCP Server](https://mcpnavi.jp/servers/neon-mcp-server/) ― Neon の Postgres プロジェクト、ブランチ、SQL を扱う公式サーバー。（[公式サイト](https://mcp-server-neon-jet.vercel.app)）
  - 提供元: [Neon](https://mcpnavi.jp/providers/neon/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [PlanetScale MCP server](https://mcpnavi.jp/servers/planetscale-mcp/) ― PlanetScale の組織、データベース、ブランチ、Insights のデータを AI エージェントから扱う PlanetScale のホスト型リモートサーバー。クエリを実行しない Insights 専用のエンドポイントもある。（[公式サイト](https://planetscale.com/docs/mcp-server)）
  - 提供元: [PlanetScale, Inc.](https://mcpnavi.jp/providers/planetscale-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Postgres MCP Pro](https://mcpnavi.jp/servers/postgres-mcp-pro/) ― Postgres の性能分析、索引助言、ヘルスチェックを提供するサーバー。（[リポジトリ](https://github.com/crystaldba/postgres-mcp)）
  - 提供元: [crystaldba](https://mcpnavi.jp/providers/crystaldba/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Redis MCP Server](https://mcpnavi.jp/servers/redis-mcp-server/) ― Redis のデータを検索・操作する公式サーバー。（[公式サイト](https://redis.io/docs/latest/integrate/redis-mcp/)）
  - 提供元: [Redis](https://mcpnavi.jp/providers/redis/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Render MCP server](https://mcpnavi.jp/servers/render-mcp-server/) ― Render のサービス、デプロイ、ログ、メトリクス、Postgres を AI エージェントから扱う公式サーバー。サービスやデータベースの作成、デプロイの実行、環境変数の更新、サービスの停止と再開ができる。サービス設定の直接変更には対応せず、Blueprint のツールは早期アクセス。（[公式サイト](https://render.com/)）
  - 提供元: [Render Services, Inc.](https://mcpnavi.jp/providers/render-services-inc/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [SingleStore MCP Server](https://mcpnavi.jp/servers/singlestore-mcp-server/) ― SingleStore の管理 API とサービスを AI エージェントから使う SingleStore の公式ローカルサーバー。起動時にブラウザでの OAuth で認証する。（[公式サイト](https://github.com/singlestore-labs/mcp-server-singlestore)）
  - 提供元: [SingleStore, Inc.](https://mcpnavi.jp/providers/singlestore-inc/) / 提供形態: 自分で動かす / 認証方式: OAuth 2.0、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Supabase MCP Server](https://mcpnavi.jp/servers/supabase-mcp-server/) ― Supabase のプロジェクト、テーブル、SQL、Edge Functions を扱う公式サーバー。（[公式サイト](https://supabase.com/mcp)）
  - 提供元: [Supabase](https://mcpnavi.jp/providers/supabase/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [TabeData MCP](https://mcpnavi.jp/servers/tabedata-mcp/) ― コンビニ、外食、食品の栄養情報を日本語と英語の両方で返すサーバー。（[公式サイト](https://marselbait.me)）
  - 提供元: [mrslbt](https://mcpnavi.jp/providers/mrslbt/) / 提供形態: 自分で動かす / 認証方式: なし、APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Turso MCP](https://mcpnavi.jp/servers/turso-mcp/) ― Turso Cloud のデータベースを AI エージェントから扱う Turso のホスト型リモートサーバー。OAuth でログインし、API トークンを貼り付ける必要はない。（[公式サイト](https://github.com/tursodatabase/turso-mcp)）
  - 提供元: [ChiselStrike Inc.](https://mcpnavi.jp/providers/chiselstrike-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Upstash MCP](https://mcpnavi.jp/servers/upstash-mcp/) ― Upstash の Redis、QStash、Workflow、Vector、Search などを AI エージェントから管理する Upstash の公式サーバー。ホスト型のリモート版と、手元で動かす版がある。（[公式サイト](https://upstash.com/docs/agent-resources/mcp)）
  - 提供元: [Upstash](https://mcpnavi.jp/providers/upstash/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: なし / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Weaviate MCP server](https://mcpnavi.jp/servers/weaviate-mcp-server/) ― Weaviate に組み込まれた MCP サーバーで、スキーマの確認、ベクトル検索やハイブリッド検索、オブジェクトの変更を AI エージェントから行う。エンドポイントはクラスターごとで /v1/mcp。v1.38 で追加。（[公式サイト](https://docs.weaviate.io/weaviate/configuration/mcp-server)）
  - 提供元: [Weaviate B.V.](https://mcpnavi.jp/providers/weaviate-bv/) / 提供形態: 不明 / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="others-cloud"></a>クラウド基盤

- [DigitalOcean MCP](https://mcpnavi.jp/servers/digitalocean-mcp/) ― DigitalOcean の App Platform、Droplet、Kubernetes、データベースなどを AI エージェントから扱う公式サーバー。サービスごとのリモートエンドポイントと、npx で動かすローカル版がある。（[公式サイト](https://www.digitalocean.com/)）
  - 提供元: [DigitalOcean, LLC](https://mcpnavi.jp/providers/digitalocean-llc/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.0、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Docker MCP Gateway](https://mcpnavi.jp/servers/docker-mcp-gateway/) ― コンテナで MCP サーバーを実行・管理する Docker のゲートウェイ。（[リポジトリ](https://github.com/docker/mcp-gateway)）
  - 提供元: [Docker](https://mcpnavi.jp/providers/docker/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Fly.io MCP server (flyctl)](https://mcpnavi.jp/servers/flyctl-mcp-server/) ― Fly.io のアプリ、Machines、ボリューム、シークレット、ログを AI エージェントから扱う公式サーバー。flyctl の fly mcp server で動かすローカル版から、ホスト型の https://mcp.fly.io への移行が案内されている。（[公式サイト](https://fly.io/)）
  - 提供元: [Fly.io, Inc.](https://mcpnavi.jp/providers/flyio-inc/) / 提供形態: URLで接続、自分で動かす / 認証方式: APIキー、OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [MCP Server Kubernetes (Flux159)](https://mcpnavi.jp/servers/mcp-server-kubernetes-flux159/) ― kubeconfig を読み込んで Kubernetes クラスターに接続し、リソースの参照と管理を AI エージェントから行うコミュニティ製サーバー。（[公式サイト](https://github.com/Flux159/mcp-server-kubernetes)）
  - 提供元: [Flux159](https://mcpnavi.jp/providers/flux159/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Netlify MCP server](https://mcpnavi.jp/servers/netlify-mcp/) ― Netlify のプロジェクト作成、デプロイ、設定を Netlify CLI を通じて AI エージェントから扱う公式サーバー。リモートサーバーと npx で動かすローカル版がある。（[公式サイト](https://www.netlify.com/)）
  - 提供元: [Netlify, Inc.](https://mcpnavi.jp/providers/netlify-inc/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Railway MCP server](https://mcpnavi.jp/servers/railway-mcp-server/) ― Railway のプロジェクト、デプロイ、データベース、オブザーバビリティを AI エージェントから扱う公式サーバー。mcp.railway.com のリモートサーバーに、OAuth か Railway CLI の railway mcp で接続する。CLI には railway mcp local で起動するローカルサーバーもある。（[公式サイト](https://railway.com/)）
  - 提供元: [Railway Corporation](https://mcpnavi.jp/providers/railway-corporation/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Vercel MCP Adapter](https://mcpnavi.jp/servers/vercel-mcp-adapter/) ― 自分の MCP サーバーを Next.js、Nuxt、SvelteKit などで公開するためのアダプタ（mcp-handler）。（[公式サイト](https://www.npmjs.com/package/mcp-handler)）
  - 提供元: [Vercel](https://mcpnavi.jp/providers/vercel/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="others-web-search"></a>検索・Web取得

- [Apify MCP Server](https://mcpnavi.jp/servers/apify-mcp-server/) ― Apify のアクター経由で、SNS や検索エンジンからデータを取得するサーバー。（[公式サイト](https://mcp.apify.com)）
  - 提供元: [Apify](https://mcpnavi.jp/providers/apify/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー、なし / 国内法人: なし / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [ArXiv MCP Server](https://mcpnavi.jp/servers/arxiv-mcp-server/) ― arXiv の論文を AI エージェントから検索、ダウンロードし、読むためのコミュニティ製ローカルサーバー。（[公式サイト](https://github.com/blazickjp/arxiv-mcp-server)）
  - 提供元: [blazickjp](https://mcpnavi.jp/providers/blazickjp/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Bright Data MCP](https://mcpnavi.jp/servers/brightdata-mcp/) ― Bright Data で検索、クロール、ページ取得、ブラウザー操作を AI エージェントから行う公式サーバー。ホスト型のリモートサーバーと npx のローカル版がある。無料枠は月 5,000 リクエスト。（[公式サイト](https://brightdata.com/ai/mcp-server)）
  - 提供元: [Bright Data Ltd.](https://mcpnavi.jp/providers/bright-data-ltd/) / 提供形態: URLで接続、自分で動かす / 認証方式: APIキー、OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Crawl4AI MCP](https://mcpnavi.jp/servers/crawl4ai-mcp/) ― ウェブページのクロールと Markdown への変換、抽出、検索を AI エージェントから行う Crawl4AI のリモートサーバー。従量課金で、セルフホスト版もある。（[公式サイト](https://crawl4ai.com/)）
  - 提供元: [CONTEXT4AI PTE LTD](https://mcpnavi.jp/providers/context4ai-pte-ltd/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [DataForSEO MCP Server](https://mcpnavi.jp/servers/dataforseo-mcp/) ― DataForSEO の SERP、キーワード、被リンクなどの API を AI エージェントから呼び出す公式サーバー。ホスト型のリモートサーバーのほか、npx でローカルにも起動できる。（[公式サイト](https://dataforseo.com/)）
  - 提供元: [DataForSEO OU](https://mcpnavi.jp/providers/dataforseo-ou/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.0、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Desearch](https://mcpnavi.jp/servers/desearch-mcp/) ― Web 検索、X や Reddit、YouTube などの SNS の検索、Web ページの抽出とクロール、人物と企業の検索を AI エージェントから行うリモートサーバー。ツールの呼び出しには、Desearch アカウントでのサインインか API キーを使う。（[公式サイト](https://www.desearch.ai/)）
  - 提供元: [Desearch](https://mcpnavi.jp/providers/desearch/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [DuckDuckGo Search MCP Server](https://mcpnavi.jp/servers/duckduckgo-mcp-server/) ― DuckDuckGo でウェブ検索し、ページの内容を取得して整えるコミュニティ製サーバー。（[公式サイト](https://github.com/nickclyde/duckduckgo-mcp-server)）
  - 提供元: [nickclyde](https://mcpnavi.jp/providers/nickclyde/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Exa MCP Server](https://mcpnavi.jp/servers/exa-mcp-server/) ― Exa の Web 検索と企業調査を提供するサーバー。（[公式サイト](https://exa.ai/docs/reference/exa-mcp)）
  - 提供元: [Exa](https://mcpnavi.jp/providers/exa/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー、なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Firecrawl MCP Server](https://mcpnavi.jp/servers/firecrawl-mcp-server/) ― Web ページの取得、クロール、構造化抽出を提供する Firecrawl の公式サーバー。（[公式サイト](https://firecrawl.dev)）
  - 提供元: [Firecrawl](https://mcpnavi.jp/providers/firecrawl/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー、なし / 国内法人: なし / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Jina AI MCP](https://mcpnavi.jp/servers/jina-ai-mcp/) ― Jina AI の Web 検索、URL の読み取り、論文検索、再ランキングを AI エージェントから使う公式リモートサーバー。一部のツールは API キーなしで使えるが、多くのツールは Jina の API キーが必要。（[公式サイト](https://jina.ai/)）
  - 提供元: [Jina AI GmbH](https://mcpnavi.jp/providers/jina-ai-gmbh/) / 提供形態: URLで接続 / 認証方式: APIキー、なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Kagi MCP](https://mcpnavi.jp/servers/kagi-mcp/) ― Kagi の Web 検索とページ本文の取得を AI エージェントから使う公式サーバー。Kagi が運営するリモートサーバーと、uvx で動かすローカル版があり、どちらも Kagi の API キーを使う。（[公式サイト](https://kagi.com/)）
  - 提供元: [Kagi Inc.](https://mcpnavi.jp/providers/kagi-inc/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Linkup MCP](https://mcpnavi.jp/servers/linkup-mcp/) ― Linkup の Web 検索、ページ取得、リサーチを AI エージェントから使う公式サーバー。リモートサーバーと npx で動かすローカル版があり、Linkup の API キーを使う。（[公式サイト](https://www.linkup.so/)）
  - 提供元: [Linkup Technologies](https://mcpnavi.jp/providers/linkup-technologies/) / 提供形態: URLで接続、自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Lordevo Shop](https://mcpnavi.jp/servers/lordevo-shop/) ― Web ページの Markdown 取得、リンクや DNS の確認、SEO の簡易診断などのツールを AI エージェントから呼び出すリモートサーバー。料金は 1 回ごとに USDC（x402）で払い、一部のツールは 1 日 3 回まで無料で試せる。（[公式サイト](https://shop.lordevo.com/)）
  - 提供元: [Lordevo Sdn. Bhd.](https://mcpnavi.jp/providers/lordevo-sdn-bhd/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月24日
- [Oxylabs MCP](https://mcpnavi.jp/servers/oxylabs-mcp/) ― Oxylabs の Web Scraper API（Classic）で、ウェブページの取得や Google、Amazon のスクレイピングを AI エージェントから行う公式サーバー。ホスト型と uvx のローカル版がある。Web Scraper API は既存の顧客向けで、新規の連携には Oxylabs Web API の MCP サーバーが案内されている。（[公式サイト](https://oxylabs.io/)）
  - 提供元: [oxylabs, UAB](https://mcpnavi.jp/providers/oxylabs-uab/) / 提供形態: URLで接続、自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [SearXNG MCP Server](https://mcpnavi.jp/servers/mcp-searxng/) ― SearXNG の API を通してウェブ検索とページ取得を AI エージェントから行うコミュニティ製サーバー。自分で運用するか信頼できる SearXNG インスタンスが必要。（[公式サイト](https://github.com/ihor-sokoliuk/mcp-searxng)）
  - 提供元: [ihor-sokoliuk](https://mcpnavi.jp/providers/ihor-sokoliuk/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [SerpApi MCP Server](https://mcpnavi.jp/servers/serpapi-mcp/) ― SerpApi で Google、Bing、YouTube などの検索結果を取得し、ページの抽出も行う公式サーバー。ホスト型のリモートサーバーに API キーで接続し、ローカルでも動かせる。無料プランは月 250 検索。（[公式サイト](https://serpapi.com/)）
  - 提供元: [SerpApi, LLC](https://mcpnavi.jp/providers/serpapi-llc/) / 提供形態: URLで接続、自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Tavily MCP Server](https://mcpnavi.jp/servers/tavily-mcp-server/) ― Tavily の Web 検索、抽出、クロールを提供するサーバー。API キーが必要。（[リポジトリ](https://github.com/tavily-ai/tavily-mcp)）
  - 提供元: [Tavily](https://mcpnavi.jp/providers/tavily/) / 提供形態: URLで接続、自分で動かす / 認証方式: APIキー、OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Wikipedia MCP](https://mcpnavi.jp/servers/wikipedia-mcp/) ― Wikipedia の検索と記事取得を行うサーバー。（[公式サイト](https://pypi.org/project/wikipedia-mcp/)）
  - 提供元: [Rudra-ravi](https://mcpnavi.jp/providers/rudra-ravi/) / 提供形態: 自分で動かす / 認証方式: なし、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [XCrawl](https://mcpnavi.jp/servers/xcrawl-mcp/) ― Web ページのスクレイピング、サイトのクロール、検索結果の取得を AI エージェントから行うサーバー。API キーを URL に入れるリモート接続と、npm パッケージの両方がある。（[公式サイト](https://www.xcrawl.com/)）
  - 提供元: [Xcrawl LLC](https://mcpnavi.jp/providers/xcrawl-llc/) / 提供形態: URLで接続、自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [You.com MCP](https://mcpnavi.jp/servers/you-com-mcp/) ― You.com の Web 検索、ページ本文の取得、リサーチを AI エージェントから使う公式サーバー。リモートサーバーと npx で動かすローカル版があり、無料のエンドポイントは 1 日 100 件までキーなしで使える。（[公式サイト](https://you.com/)）
  - 提供元: [SuSea, Inc.](https://mcpnavi.jp/providers/susea-inc/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー、なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="others-files-storage"></a>ファイル・ストレージ

- [Desktop Commander](https://mcpnavi.jp/servers/desktop-commander/) ― ターミナル操作、ファイル検索、差分編集をエージェントに与えるサーバー。（[公式サイト](https://desktopcommander.app/)）
  - 提供元: [wonderwhy-er](https://mcpnavi.jp/providers/wonderwhy-er/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: なし / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Find a Doc MCP](https://mcpnavi.jp/servers/find-a-doc-mcp/) ― 日本で医師を探す Find a Doc のサーバー。（[公式サイト](https://www.findadoc.jp/)）
  - 提供元: [ourjapanlife](https://mcpnavi.jp/providers/ourjapanlife/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Google Workspace MCP](https://mcpnavi.jp/servers/google-workspace-mcp/) ― Gmail、ドライブ、カレンダー、ドキュメント、スプレッドシートなど Google Workspace の 12 のサービスを 1 つのサーバーで AI エージェントから扱うコミュニティ製サーバー。自分の Google Cloud の OAuth クライアントを使う。（[公式サイト](https://workspacemcp.com/)）
  - 提供元: [taylorwilsdon](https://mcpnavi.jp/providers/taylorwilsdon/) / 提供形態: 自分で動かす / 認証方式: OAuth 2.1 / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [HubSpot MCP](https://mcpnavi.jp/servers/hubspot-mcp/) ― HubSpot のコンタクト、会社、商談を扱うサーバー。（[リポジトリ](https://github.com/baryhuang/mcp-hubspot)）
  - 提供元: [baryhuang](https://mcpnavi.jp/providers/baryhuang/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Sakenowa MCP](https://mcpnavi.jp/servers/sakenowa-mcp/) ― 日本酒の味空間を Sakenowa のオープンデータで検索するサーバー。（[リポジトリ](https://github.com/mame0001/sakenowa-mcp)）
  - 提供元: [mame0001](https://mcpnavi.jp/providers/mame0001/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="others-communication"></a>コミュニケーション

- [Asana MCP Server](https://mcpnavi.jp/servers/asana-mcp-server/) ― Asana のタスク、プロジェクト、チームを扱うサーバー。（[リポジトリ](https://github.com/cristip73/mcp-server-asana)）
  - 提供元: [cristip73](https://mcpnavi.jp/providers/cristip73/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [I Hate Licking Envelopes](https://mcpnavi.jp/servers/i-hate-licking-envelopes/) ― AI エージェントが書いた手紙を印刷し、米国の郵便（USPS）で送るリモートサーバー。普通郵便と配達証明付きの郵便を選べ、支払いは利用者が決済ページで行う。宛先と差出人の住所はどちらも米国内に限る。（[公式サイト](https://ihatelickingenvelopes.com/)）
  - 提供元: [Vistar Ventures LLC](https://mcpnavi.jp/providers/vistar-ventures-llc/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月24日
- [Intercom MCP サーバー](https://mcpnavi.jp/servers/intercom-mcp/) ― Intercom の会話、連絡先、会社、ヘルプセンター記事を AI エージェントから扱う Intercom の公式リモートサーバー。US と EU のワークスペースに対応し、AU には対応していない。（[公式サイト](https://www.intercom.com/)）
  - 提供元: [Intercom, Inc.](https://mcpnavi.jp/providers/intercom-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [japan-mcp-servers](https://mcpnavi.jp/servers/japan-mcp-servers/) ― LINE、楽天ウェブサービス、freee 会計のサーバーを 1 つのリポジトリにまとめたもの。（[公式サイト](https://marselbait.me)）
  - 提供元: [mrslbt](https://mcpnavi.jp/providers/mrslbt/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Klaviyo MCP Server](https://mcpnavi.jp/servers/klaviyo-mcp-server/) ― Klaviyo のキャンペーン、フロー、レポートを AI エージェントから扱う公式サーバー。リモートサーバーは Owner、Admin、Manager、または Integrations 権限を持つカスタムロールのユーザーが使え、ローカルでは uvx で起動する。（[公式サイト](https://developers.klaviyo.com/en/docs/klaviyo_mcp_server)）
  - 提供元: [Klaviyo, Inc.](https://mcpnavi.jp/providers/klaviyo-inc/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [LinkedIn MCP Server](https://mcpnavi.jp/servers/linkedin-mcp-server/) ― 自分の LinkedIn アカウントでログインしたブラウザーを使い、プロフィール、求人、メッセージなどを AI エージェントから扱うコミュニティ製サーバー。（[公式サイト](https://github.com/stickerdaniel/linkedin-mcp-server)）
  - 提供元: [stickerdaniel](https://mcpnavi.jp/providers/stickerdaniel/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Peeve](https://mcpnavi.jp/servers/peeve/) ― AI カスタマーサポートサービス Peeve のワークスペースを AI エージェントから操作する公式リモートサーバー。引き継がれた問い合わせへの返信、顧客の履歴の確認、設定の変更などを、サインインした利用者の権限の範囲で行う。（[公式サイト](https://peeve.ai/)）
  - 提供元: [Veltron LLC](https://mcpnavi.jp/providers/veltron-llc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月24日
- [Resend MCP](https://mcpnavi.jp/servers/resend-mcp/) ― Resend でメールを送る公式サーバー。（[リポジトリ](https://github.com/resend/resend-mcp)）
  - 提供元: [Resend](https://mcpnavi.jp/providers/resend/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Slack MCP Server](https://mcpnavi.jp/servers/slack-mcp-server/) ― Slack のチャンネル、メッセージ、検索を扱うコミュニティサーバー。（[リポジトリ](https://github.com/korotovsky/slack-mcp-server)）
  - 提供元: [korotovsky](https://mcpnavi.jp/providers/korotovsky/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Slack MCP サーバー](https://mcpnavi.jp/servers/slack-mcp-official/) ― Slack のチャンネル検索やメッセージ送信を AI エージェントから行う Slack の公式リモートサーバー。利用できるのは Slack Marketplace で公開されたアプリと社内アプリだけ。（[公式サイト](https://slack.com/)）
  - 提供元: [Slack Technologies, LLC](https://mcpnavi.jp/providers/slack-technologies-llc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Spaces](https://mcpnavi.jp/servers/spaces/) ― Instagram、WhatsApp、LinkedIn、Messenger などのアカウントのメッセージを AI エージェントから読み、返信やコメント対応、投稿を行う公式リモートサーバー。人への引き継ぎもできる。LINE への対応はベータ版。（[公式サイト](https://www.spacesos.com/)）
  - 提供元: [SpacesOS Inc.](https://mcpnavi.jp/providers/spacesos-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月24日
- [X API MCP](https://mcpnavi.jp/servers/x-api-mcp/) ― X のポスト、検索、ユーザー、ブックマーク、ニュースとトレンドを AI エージェントから扱う公式リモートサーバー。URL に ?read_only=true を付けると読み取りだけになる。（[公式サイト](https://docs.x.com/tools/mcp)）
  - 提供元: [X](https://mcpnavi.jp/providers/x/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Zoom MCP サーバー](https://mcpnavi.jp/servers/zoom-mcp/) ― Zoom のミーティング、録画、文字起こし、チャット、ドキュメントを AI エージェントから扱う Zoom の公式リモートサーバー。地域ごとのゲートウェイもある。（[公式サイト](https://www.zoom.com/)）
  - 提供元: [Zoom Communications, Inc.](https://mcpnavi.jp/providers/zoom-communications-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="others-project-management"></a>プロジェクト管理

- [Asana MCP サーバー](https://mcpnavi.jp/servers/asana-mcp-official/) ― Asana のタスク、プロジェクト、レポートを AI エージェントから扱う Asana の公式リモートサーバー。（[公式サイト](https://asana.com/)）
  - 提供元: [Asana, Inc.](https://mcpnavi.jp/providers/asana-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Atlassian MCP (mcp-atlassian)](https://mcpnavi.jp/servers/atlassian-mcp-mcp-atlassian/) ― Jira と Confluence を扱うコミュニティサーバー。Atlassian も公式の Rovo MCP を提供している。（[公式サイト](https://mcp-atlassian.soomiles.com)）
  - 提供元: [sooperset](https://mcpnavi.jp/providers/sooperset/) / 提供形態: 自分で動かす / 認証方式: APIキー、OAuth 2.0 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Atlassian MCP Server](https://mcpnavi.jp/servers/atlassian-rovo-mcp/) ― Jira、Confluence、Jira Service Management、Bitbucket などのデータを AI エージェントから扱う Atlassian の公式リモートサーバー。一部のツール呼び出しは Rovo クレジットを消費する。（[公式サイト](https://www.atlassian.com/platform/mcp)）
  - 提供元: [Atlassian](https://mcpnavi.jp/providers/atlassian/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月24日
- [Backlog MCP Server (Rust)](https://mcpnavi.jp/servers/backlog-mcp-server-rust/) ― Rust 実装の Backlog サーバー。（[公式サイト](http://safx-dev.blogspot.com/)）
  - 提供元: [safx](https://mcpnavi.jp/providers/safx/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Backlog MCP Server (tominaga-h)](https://mcpnavi.jp/servers/backlog-mcp-server-tominaga-h/) ― Backlog API と連携するサーバー。（[リポジトリ](https://github.com/tominaga-h/backlog-mcp-server)）
  - 提供元: [tominaga-h](https://mcpnavi.jp/providers/tominaga-h/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [ClickUp MCP サーバー](https://mcpnavi.jp/servers/clickup-mcp/) ― ClickUp のタスク、リスト、フォルダ、ドキュメントを AI エージェントから扱う ClickUp の公式リモートサーバー。すべてのプランで使えるが、1 日の呼び出し回数に上限があり、Free Forever では 100 回。（[公式サイト](https://clickup.com/)）
  - 提供元: [Mango Technologies, Inc.](https://mcpnavi.jp/providers/mango-technologies-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [KanbanMCP](https://mcpnavi.jp/servers/kanbanmcp/) ― AI エージェントがカードを引き受け、作業中の状況を記録し、引き継ぎのメモを残すカンバンボードのリモートサーバー。接続先の URL はワークスペースごとに決まる。（[公式サイト](https://kanbanmcp.com/)）
  - 提供元: [Onitsoga Labs, Inc.](https://mcpnavi.jp/providers/onitsoga-labs-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Linear MCP](https://mcpnavi.jp/servers/linear-mcp/) ― Linear の Issue、プロジェクト、サイクルを扱うサーバー。Linear のリモートサーバーも提供されている。（[公式サイト](https://linear.app/)）
  - 提供元: [Linear](https://mcpnavi.jp/providers/linear/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [monday.com MCP](https://mcpnavi.jp/servers/monday-mcp/) ― monday.com のボード、アイテム、アップデートを AI エージェントから扱う monday.com の公式サーバー。ホスト型のリモートサーバーと、API トークンで動かすローカルサーバーがある。（[公式サイト](https://monday.com/)）
  - 提供元: [monday.com Ltd.](https://mcpnavi.jp/providers/mondaycom-ltd/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Smartsheet MCP Server](https://mcpnavi.jp/servers/smartsheet-mcp-server/) ― Smartsheet のシートの要約、行の作成や更新、自動化の管理を AI エージェントから行う公式リモートサーバー。Business、Enterprise または Advanced Work Management プランが必要。（[公式サイト](https://developers.smartsheet.com/ai-mcp/smartsheet/mcp-server)）
  - 提供元: [Smartsheet Inc.](https://mcpnavi.jp/providers/smartsheet-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Todoist MCP](https://mcpnavi.jp/servers/todoist-mcp/) ― Todoist のタスクを扱う公式 MCP。リモート接続で提供されている。（[リポジトリ](https://github.com/todoist/todoist-mcp)）
  - 提供元: [Doist](https://mcpnavi.jp/providers/doist/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Trello MCP Server](https://mcpnavi.jp/servers/trello-mcp-server/) ― Trello のボード、リスト、カードを扱うサーバー。（[リポジトリ](https://github.com/delorenj/mcp-server-trello)）
  - 提供元: [delorenj](https://mcpnavi.jp/providers/delorenj/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Trello MCP サーバー](https://mcpnavi.jp/servers/trello-mcp-official/) ― Trello のボード、リスト、カード、チェックリストを AI エージェントから読み書きする Atlassian の公式リモートサーバー。完全な削除はできず、アーカイブまで。（[公式サイト](https://trello.com/mcp)）
  - 提供元: [Atlassian](https://mcpnavi.jp/providers/atlassian/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="others-knowledge"></a>ドキュメント・ナレッジ

- [All AI Data API](https://mcpnavi.jp/servers/all-ai-data-api/) ― 請求書や PDF の作成、PDF の結合とフォーム入力、CSV と Excel の変換、IBAN や VAT 番号の形式確認などを AI エージェントから行うリモートサーバー。1 日 3 回まで無料で、それ以降は前払いのクレジットか USDC（x402）で支払う。（[公式サイト](https://allai-api.allaihq.workers.dev/)）
  - 提供元: [All AI LLC](https://mcpnavi.jp/providers/all-ai-llc/) / 提供形態: URLで接続 / 認証方式: なし、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月24日
- [Basic Memory](https://mcpnavi.jp/servers/basic-memory/) ― 会話の内容をローカルの Markdown ファイルに知識として書き、AI エージェントが後から読み返せるようにするサーバー。有料のクラウド版もある。（[公式サイト](https://basicmemory.com/)）
  - 提供元: [Basic Memory LLC](https://mcpnavi.jp/providers/basic-memory-llc/) / 提供形態: URLで接続、自分で動かす / 認証方式: 不明 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Fireflies MCP](https://mcpnavi.jp/servers/fireflies-mcp/) ― Fireflies の会議の文字起こし、要約、アクションアイテムの検索と会議の管理を AI エージェントから行う公式リモートサーバー。アップロード系のツールなど一部は有料プランが必要。（[公式サイト](https://fireflies.ai/)）
  - 提供元: [Fireflies.AI Corp.](https://mcpnavi.jp/providers/firefliesai-corp/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Granola MCP](https://mcpnavi.jp/servers/granola-mcp/) ― Granola の会議メモと文字起こしを AI エージェントから検索、参照する公式リモートサーバー。無料プランは直近 30 日のメモに限られ、文字起こしとメモの編集は有料プランで使える。（[公式サイト](https://www.granola.ai/)）
  - 提供元: [Granola, Inc.](https://mcpnavi.jp/providers/granola-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Data MCP (yurukusa)](https://mcpnavi.jp/servers/japan-data-mcp-yurukusa/) ― 日本の法令、法人、統計データを英語メタデータ付きで返すリモートサーバー。（[公式サイト](https://yurukusa.itch.io)）
  - 提供元: [yurukusa](https://mcpnavi.jp/providers/yurukusa/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Law Search MCP](https://mcpnavi.jp/servers/japan-law-search-mcp/) ― e-Gov の公式データから、現行の日本法令を全文検索し、条文単位で返すサーバー。（[リポジトリ](https://github.com/easakura/japan-law-search-mcp)）
  - 提供元: [easakura](https://mcpnavi.jp/providers/easakura/) / 提供形態: 不明 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [JP ELI MCP](https://mcpnavi.jp/servers/jp-eli-mcp/) ― 日本の e-Gov 法令検索 API から、法律、政令、省令を検索、取得、引用するサーバー。（[公式サイト](https://matematicsolutions.com/en/)）
  - 提供元: [matematicsolutions](https://mcpnavi.jp/providers/matematicsolutions/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: なし / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [JP PINT MCP](https://mcpnavi.jp/servers/jp-pint-mcp/) ― 適格請求書と登録番号 (T+13) を AI エージェントから検証するサーバー。（[公式サイト](https://jp-pint-rryxbfcsxq-an.a.run.app)）
  - 提供元: [junju523](https://mcpnavi.jp/providers/junju523/) / 提供形態: 自分で動かす / 認証方式: なし、APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [jpn-laws MCP Server](https://mcpnavi.jp/servers/jpn-laws-mcp-server/) ― 日本の法令を e-Gov から検索するサーバー。（[リポジトリ](https://github.com/michimani/jpn-laws-mcp-server)）
  - 提供元: [michimani](https://mcpnavi.jp/providers/michimani/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Kokkai Kaigiroku MCP](https://mcpnavi.jp/servers/kokkai-kaigiroku-mcp/) ― 国立国会図書館の国会会議録 API にアクセスするサーバー。（[公式サイト](https://ege.fyi)）
  - 提供元: [egegungordu（日本在住）](https://mcpnavi.jp/providers/egegungordu/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Oboyu](https://mcpnavi.jp/servers/oboyu/) ― 日本語テキストの索引と検索を自前で運用するサーバー。BM25 とベクトル検索を組み合わせる。（[公式サイト](https://sonesuke.github.io/oboyu/)）
  - 提供元: [sonesuke](https://mcpnavi.jp/providers/sonesuke/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Obsidian MCP](https://mcpnavi.jp/servers/obsidian-mcp/) ― Obsidian の Vault を読み書きするサーバー。（[リポジトリ](https://github.com/MarkusPfundstein/mcp-obsidian)）
  - 提供元: [MarkusPfundstein](https://mcpnavi.jp/providers/markuspfundstein/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [OpenAI Docs MCP](https://mcpnavi.jp/servers/openai-docs-mcp/) ― OpenAI の開発者向けドキュメントを AI エージェントから検索し、ページの内容を読むための読み取り専用の公式リモートサーバー。OpenAI API は呼び出さない。（[公式サイト](https://developers.openai.com/learn/docs-mcp)）
  - 提供元: [OpenAI OpCo, LLC](https://mcpnavi.jp/providers/openai-opco-llc/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Otter MCP Server](https://mcpnavi.jp/servers/otter-mcp-server/) ― Otter の会議の文字起こし、要約、アクションアイテムを AI エージェントから検索する公式リモートサーバー。（[公式サイト](https://otter.ai/)）
  - 提供元: [Otter.ai, Inc.](https://mcpnavi.jp/providers/otterai-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Raindrop.io MCP](https://mcpnavi.jp/servers/raindrop-mcp/) ― Raindrop.io のブックマーク、コレクション、タグ、ハイライトを AI エージェントから検索、編集する公式リモートサーバー。無料プランではテキスト検索とセマンティック検索を使えない。（[公式サイト](https://raindrop.io/)）
  - 提供元: [Raindrop.io](https://mcpnavi.jp/providers/raindropio/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [ReMynd](https://mcpnavi.jp/servers/remynd/) ― パソコンの画面と通話の記録を検索できるアプリ ReMynd に内蔵されたローカルサーバー。AI エージェントが過去に画面に表示された文字、作業の流れ、通話の文字起こしを検索する。記録は既定でパソコン内に保存される。（[公式サイト](https://remyndai.com/)）
  - 提供元: [M37 Inc.](https://mcpnavi.jp/providers/m37-inc/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月24日

### <a name="others-browser-automation"></a>ブラウザ自動化

- [Browser MCP](https://mcpnavi.jp/servers/browser-mcp/) ― 手元のブラウザを AI アプリから操作するサーバー。（[公式サイト](https://browsermcp.io)）
  - 提供元: [BrowserMCP](https://mcpnavi.jp/providers/browsermcp/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Browserbase MCP](https://mcpnavi.jp/servers/browserbase-mcp/) ― クラウドのヘッドレスブラウザをエージェントに提供するサーバー。（[公式サイト](https://docs.browserbase.com/integrations/mcp/introduction)）
  - 提供元: [Browserbase](https://mcpnavi.jp/providers/browserbase/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: なし / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Chrome MCP Server](https://mcpnavi.jp/servers/chrome-mcp-server/) ― Chrome 拡張として動き、既存のブラウザプロファイルをそのまま使うサーバー。（[リポジトリ](https://github.com/hangwin/mcp-chrome)）
  - 提供元: [hangwin](https://mcpnavi.jp/providers/hangwin/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="others-observability"></a>監視・可観測性

- [Datadog MCP Server](https://mcpnavi.jp/servers/datadog-mcp-official/) ― Datadog のメトリクス、ログ、トレースなどを AI エージェントから扱う Datadog の公式リモートサーバー。サイトごとにエンドポイントがあり、一部のツールセットはプレビュー。（[公式サイト](https://www.datadoghq.com/)）
  - 提供元: [Datadog, Inc.](https://mcpnavi.jp/providers/datadog-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Datadog MCP Server](https://mcpnavi.jp/servers/datadog-mcp-server/) ― Datadog の API を介してメトリクス、ログ、モニターを扱うサーバー。（[リポジトリ](https://github.com/GeLi2001/datadog-mcp-server)）
  - 提供元: [GeLi2001](https://mcpnavi.jp/providers/geli2001/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Dynatrace MCP Server](https://mcpnavi.jp/servers/dynatrace-mcp-server/) ― Dynatrace の監視データを AI エージェントから参照するためのリモートサーバー。環境ごとのエンドポイント（https://<環境名>.apps.dynatrace.com/platform-reserved/mcp-gateway/v0.1/servers/dynatrace-mcp/mcp）に接続する。（[公式サイト](https://www.dynatrace.com/hub/detail/dynatrace-mcp-server/)）
  - 提供元: [Dynatrace](https://mcpnavi.jp/providers/dynatrace/) / 提供形態: 不明 / 認証方式: OAuth 2.0、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Honeycomb MCP](https://mcpnavi.jp/servers/honeycomb-mcp/) ― Honeycomb のテレメトリ（トレース、ログ、メトリクス）を AI エージェントから問い合わせるための公式リモートサーバー。チームで Honeycomb Intelligence を有効にする必要がある。（[公式サイト](https://docs.honeycomb.io/integrations/mcp/)）
  - 提供元: [Hound Technology, Inc.](https://mcpnavi.jp/providers/hound-technology-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [PostHog MCP](https://mcpnavi.jp/servers/posthog-mcp/) ― PostHog の分析クエリ、機能フラグ、実験、エラートラッキングなどを AI エージェントから扱う公式リモートサーバー。接続は無料で、LLM を使う一部のツールは PostHog AI の利用料の対象になる。（[公式サイト](https://posthog.com/)）
  - 提供元: [PostHog Inc.](https://mcpnavi.jp/providers/posthog-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Sentry MCP](https://mcpnavi.jp/servers/sentry-mcp/) ― Sentry のエラー、Issue、プロジェクトを扱う公式リモートサーバー。（[公式サイト](https://mcp.sentry.dev)）
  - 提供元: [Sentry](https://mcpnavi.jp/providers/sentry/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Splunk MCP Server](https://mcpnavi.jp/servers/splunk-mcp-server/) ― Splunk の検索やデータ参照を AI エージェントから行うためのサーバー。Splunkbase のアプリ（ID 7931）を Splunk に入れ、各インスタンスのエンドポイントに暗号化トークンで接続する。（[公式サイト](https://splunkbase.splunk.com/app/7931)）
  - 提供元: [Splunk LLC](https://mcpnavi.jp/providers/splunk-llc/) / 提供形態: 不明 / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月02日

### <a name="others-security"></a>セキュリティ

- [CSFaaS MCP Server](https://mcpnavi.jp/servers/csfaas-mcp/) ― ガバナンス、リスク、コンプライアンスの管理サービス CSFaaS に登録したリスク、統制、ポリシー、監査の証跡を AI エージェントから参照する公式リモートサーバー。書き込みは権限を与えたときだけ行える。OAuth または API キーで接続する。（[公式サイト](https://www.csfaas.com/)）
  - 提供元: [Darkprotect (GIB) Limited](https://mcpnavi.jp/providers/darkprotect-gib-limited/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月24日
- [Fairquery remote MCP](https://mcpnavi.jp/servers/fairquery-remote-mcp/) ― 個人情報の検出と墨消し、メールアドレスの確認、制裁リストとの照合、パッケージの脆弱性の照会、求人ボードの検索を AI エージェントから行うリモートサーバー。無料のツールと、利用者自身の Apify アカウントに課金されるツールがある。（[公式サイト](https://getfairquery.com/)）
  - 提供元: [Fairquery LLC](https://mcpnavi.jp/providers/fairquery-llc/) / 提供形態: URLで接続 / 認証方式: なし、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年11月26日
- [Falcon MCP](https://mcpnavi.jp/servers/falcon-mcp/) ― CrowdStrike Falcon の検知、インシデント、脅威インテリジェンス、脆弱性などのデータを AI エージェントから調べるための公式ローカルサーバー。（[公式サイト](https://developer.crowdstrike.com/falcon-mcp/)）
  - 提供元: [CrowdStrike](https://mcpnavi.jp/providers/crowdstrike/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [GhidraMCP](https://mcpnavi.jp/servers/ghidramcp/) ― Ghidra を LLM から操作するサーバー。（[リポジトリ](https://github.com/LaurieWired/GhidraMCP)）
  - 提供元: [LaurieWired](https://mcpnavi.jp/providers/lauriewired/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [IDA Pro MCP](https://mcpnavi.jp/servers/ida-pro-mcp/) ― IDA Pro と LLM をつなぐリバースエンジニアリング支援サーバー。（[公式サイト](https://plugins.hex-rays.com/mrexodia/ida-pro-mcp)）
  - 提供元: [mrexodia](https://mcpnavi.jp/providers/mrexodia/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Food Safety MCP](https://mcpnavi.jp/servers/japan-food-safety-mcp/) ― 厚生労働省の食品添加物と残留農薬基準を返す、日本市場向けのサーバー。（[リポジトリ](https://github.com/haraita365/japan-food-safety-mcp)）
  - 提供元: [SUTEKINA JIKAN, LLC](https://mcpnavi.jp/providers/sutekina-jikan-llc/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年09月13日
- [Japan UX MCP](https://mcpnavi.jp/servers/japan-ux-mcp/) ― 日本語サイトのフォーム、タイポグラフィ、レイアウト、信頼表示、敬語、季節表現を生成、監査するサーバー。（[公式サイト](https://www.npmjs.com/package/japan-ux-mcp)）
  - 提供元: [mrslbt](https://mcpnavi.jp/providers/mrslbt/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Okta MCP Server](https://mcpnavi.jp/servers/okta-mcp-server/) ― Okta 組織のユーザー、グループ、アプリケーション、ポリシーなどを AI エージェントから管理するためのローカルサーバー。（[公式サイト](https://developer.okta.com/blog/2025/09/22/okta-mcp-server)）
  - 提供元: [Okta](https://mcpnavi.jp/providers/okta/) / 提供形態: 自分で動かす / 認証方式: OAuth 2.0 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Semgrep MCP](https://mcpnavi.jp/servers/semgrep-mcp/) ― Semgrep の静的解析をエージェントから実行する公式サーバー。（[公式サイト](https://mcp.semgrep.ai)）
  - 提供元: [Semgrep](https://mcpnavi.jp/providers/semgrep/) / 提供形態: URLで接続、自分で動かす / 認証方式: なし、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Vault MCP Server](https://mcpnavi.jp/servers/vault-mcp-server/) ― HashiCorp Vault のマウントと KV シークレットを AI エージェントから作成、参照、削除するためのローカルサーバー。信頼できるネットワークでのローカル利用を前提にしている。（[公式サイト](https://github.com/hashicorp/vault-mcp-server)）
  - 提供元: [HashiCorp](https://mcpnavi.jp/providers/hashicorp/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [ドメイン番人 MCP](https://mcpnavi.jp/servers/domain-bannin-mcp/) ― 公開ドメインの SPF / DKIM / DMARC、SSL 証明書、DNS、登録情報などの設定を、公開情報だけで AI エージェントから調べる公式リモートサーバー。登録も認証もいらない。（[公式サイト](https://domain-bannin.jp/)）
  - 提供元: [合同会社 end2end](https://mcpnavi.jp/providers/end2end/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月02日

### <a name="others-payments"></a>決済・金融

- [Adyen MCP Server](https://mcpnavi.jp/servers/adyen-mcp/) ― Adyen の Checkout API と Management API を AI エージェントから呼び出す公式のローカルサーバー。npx で起動し、Adyen の API キーで認証する。アルファ版。（[公式サイト](https://docs.adyen.com/development-resources/mcp-server/)）
  - 提供元: [Adyen N.V.](https://mcpnavi.jp/providers/adyen-nv/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Brex MCP](https://mcpnavi.jp/servers/brex-mcp/) ― Brex の経費、カード、取引、請求書などを AI エージェントから扱う公式リモートサーバー。ベータ版で、管理者が設定で有効にする必要がある。（[公式サイト](https://www.brex.com/)）
  - 提供元: [Brex LLC](https://mcpnavi.jp/providers/brex-llc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [BRIJ](https://mcpnavi.jp/servers/brij/) ― 航空券とホテルの検索と予約、オンラインショップの商品の購入を AI エージェントから行い、代金を USDC で支払うリモートサーバー。（[公式サイト](https://travel.brij.fi/)）
  - 提供元: [BRIJ Digital Inc.](https://mcpnavi.jp/providers/brij-digital-inc/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [CAM verdict MCP](https://mcpnavi.jp/servers/cam-verdict-mcp/) ― 販売価格、原価、送料、手数料、返品引当、その他の変動費から 1 注文あたりの利益を計算し、仕入れ前の採算を TEST_CANDIDATE、HOLD、REJECT で判定する CAM の基準を AI エージェントから使うローカルサーバー。金額は円で入力する。（[公式サイト](https://kau17033.github.io/cam-product-viability-standard/)）
  - 提供元: [kau17033](https://mcpnavi.jp/providers/kau17033/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japanese Locale MCP](https://mcpnavi.jp/servers/japanese-locale-mcp/) ― 和暦、適格請求書、法人番号、郵便番号、ローマ字化など 39 の日本語ロケール API をまとめたサーバー。
  - 提供元: [Torify](https://mcpnavi.jp/providers/torify/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年09月13日
- [Mercury MCP](https://mcpnavi.jp/servers/mercury-mcp/) ― Mercury の残高、支出、明細、送金リクエストなどを AI エージェントから扱う公式リモートサーバー。ベータ版で、送金と振替は Mercury 側での承認が必要。（[公式サイト](https://mercury.com/)）
  - 提供元: [Mercury Technologies, Inc.](https://mcpnavi.jp/providers/mercury-technologies-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [OwlChart](https://mcpnavi.jp/servers/owlchart/) ― 暗号資産と株式の建玉、清算、資金調達率、板の厚み、現物 ETF の資金流出入、チャートパターンなどの市場データを AI エージェントから読むリモートサーバー。（[公式サイト](https://owlchart.com/)）
  - 提供元: [OwlChart](https://mcpnavi.jp/providers/owlchart/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー、なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [PayPal MCP Server](https://mcpnavi.jp/servers/paypal-mcp-server/) ― PayPal の請求書作成や取引の確認などを AI エージェントから行う公式 MCP サーバー。npx で起動し、PayPal のアクセストークンで接続する。（[公式サイト](https://developer.paypal.com/tools/mcp-server/)）
  - 提供元: [PayPal, Inc.](https://mcpnavi.jp/providers/paypal-inc/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [PayPay MCP](https://mcpnavi.jp/servers/paypay-mcp/) ― PayPay の決済 API で QR コード発行、決済確認、返金、取消を扱うサーバー。（[公式サイト](https://www.npmjs.com/package/paypay-mcp)）
  - 提供元: [mrslbt](https://mcpnavi.jp/providers/mrslbt/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [QuickBooks Online MCP Server](https://mcpnavi.jp/servers/quickbooks-online-mcp-server/) ― QuickBooks Online の取引先、請求書、レポートなどを AI エージェントから扱う公式のローカルサーバー。リポジトリからビルドして stdio で動かし、Intuit Developer Portal に登録したアプリの OAuth 2.0 で認証する。（[公式サイト](https://github.com/intuit/quickbooks-online-mcp-server)）
  - 提供元: [Intuit Inc.](https://mcpnavi.jp/providers/intuit-inc/) / 提供形態: 自分で動かす / 認証方式: OAuth 2.0 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Xero MCP Server](https://mcpnavi.jp/servers/xero-mcp-server/) ― Xero の会計 API の連絡先、勘定科目、請求書などを AI エージェントから扱う公式サーバー。npx で起動し、Xero のカスタム接続またはベアラートークンで認証する。（[公式サイト](https://developer.xero.com/)）
  - 提供元: [Xero Limited](https://mcpnavi.jp/providers/xero-limited/) / 提供形態: 自分で動かす / 認証方式: OAuth 2.0 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="others-crm-sales"></a>CRM・営業

- [Attio MCP](https://mcpnavi.jp/servers/attio-mcp/) ― Attio の人、会社、取引などのレコード、ノート、タスクを AI エージェントから検索、作成、更新する公式リモートサーバー。SQL ツールは一部のプランでは使えない。（[公式サイト](https://attio.com/)）
  - 提供元: [Attio Ltd.](https://mcpnavi.jp/providers/attio-ltd/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Close MCP Server](https://mcpnavi.jp/servers/close-mcp-server/) ― Close の CRM データを AI エージェントから読み書きする公式リモートサーバー。読み取りのみ、書き込み、削除を含む書き込みの 3 段階のスコープを選べる。（[公式サイト](https://www.close.com/)）
  - 提供元: [Elastic Inc](https://mcpnavi.jp/providers/elastic-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.0、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Salesforce MCP](https://mcpnavi.jp/servers/salesforce-mcp/) ― Salesforce のオブジェクトと SOQL を扱うサーバー。（[リポジトリ](https://github.com/smn2gnt/MCP-Salesforce)）
  - 提供元: [smn2gnt](https://mcpnavi.jp/providers/smn2gnt/) / 提供形態: 自分で動かす / 認証方式: APIキー、OAuth 2.0 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [SoftSync AI](https://mcpnavi.jp/servers/softsync-ai/) ― CRM サービス SoftSync AI に AI エージェントから接続するリモートサーバー。OAuth でサインインして使う。（[公式サイト](https://softsync.ai/)）
  - 提供元: [SoftSync AI Inc.](https://mcpnavi.jp/providers/softsync-ai-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Zendesk MCP Server](https://mcpnavi.jp/servers/zendesk-mcp-server/) ― Zendesk のチケットとヘルプセンター記事を扱うサーバー。（[リポジトリ](https://github.com/reminia/zendesk-mcp-server)）
  - 提供元: [reminia](https://mcpnavi.jp/providers/reminia/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="others-marketing-seo"></a>マーケティング・SEO

- [Alertmouse MCP](https://mcpnavi.jp/servers/alertmouse-mcp/) ― Web 上でのブランド、製品、競合への言及を追跡するサービス Alertmouse のアラートと言及を、AI エージェントから扱う公式リモートサーバー。有料プランで利用でき、OAuth で接続する。（[公式サイト](https://alertmouse.com/)）
  - 提供元: [Alertmouse LLC](https://mcpnavi.jp/providers/alertmouse-llc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月24日
- [OffMedian](https://mcpnavi.jp/servers/offmedian/) ― X（旧 Twitter）の投稿を投稿者ごとの普段の閲覧数と比べ、伸びている投稿、話題、クリエイターを AI エージェントから調べるリモートサーバー。読み取り専用で、API キーで接続する。英語と中国語の投稿が中心。（[公式サイト](https://offmedian.com/)）
  - 提供元: [Kai Jiang](https://mcpnavi.jp/providers/kai-jiang/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月24日
- [Semrush MCP](https://mcpnavi.jp/servers/semrush-mcp/) ― Semrush の SEO データ、Trends API のトラフィックと市場データ、プロジェクトのデータを AI エージェントから取得する公式リモートサーバー。対象プランが必要で、API ユニットを消費する。（[公式サイト](https://www.semrush.com/)）
  - 提供元: [Semrush Inc.](https://mcpnavi.jp/providers/semrush-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Seonix MCP](https://mcpnavi.jp/servers/seonix-mcp/) ― SEO 自動化サービス Seonix に登録したサイトのサイトヘルス、修正プラン、Search Console と Google アナリティクスのデータ、キーワード調査、記事を AI エージェントから扱うリモートサーバー。無料プランでも使える。Seonix の AI や有料データを使う操作には有料プランが必要。（[公式サイト](https://seonix.ai/mcp)）
  - 提供元: [Pavlo Fedotov](https://mcpnavi.jp/providers/pavlo-fedotov/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Similarweb MCP](https://mcpnavi.jp/servers/similarweb-mcp/) ― Similarweb のウェブサイトのトラフィック、ランク、オーディエンス、アプリのデータを AI エージェントから取得する公式リモートサーバー。API アクセス付きのプラン（API-only、Business、Enterprise）が必要。（[公式サイト](https://www.similarweb.com/)）
  - 提供元: [Similarweb Ltd.](https://mcpnavi.jp/providers/similarweb-ltd/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Webflow MCP サーバー](https://mcpnavi.jp/servers/webflow-mcp/) ― Webflow のデザイン、CMS、ページ、アセットを AI エージェントから扱う Webflow の公式リモートサーバー。1 回の認可で 1 つのワークスペースにつながる。（[公式サイト](https://webflow.com/)）
  - 提供元: [Webflow, Inc.](https://mcpnavi.jp/providers/webflow-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [WordPress.com MCP](https://mcpnavi.jp/servers/wordpress-com-mcp/) ― 1 つのエンドポイントから、WordPress.com アカウントのすべてのサイトを AI エージェントで読み書きする Automattic の公式リモートサーバー。無料サイトを含むすべてのサイトで使える。（[公式サイト](https://wordpress.com/)）
  - 提供元: [Automattic Inc.](https://mcpnavi.jp/providers/automattic-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="others-design"></a>デザイン

- [Blender MCP](https://mcpnavi.jp/servers/blender-mcp/) ― Blender を自然言語で操作するコミュニティのサーバー。（[公式サイト](https://mcp-for-blender.com/)）
  - 提供元: [ahujasid](https://mcpnavi.jp/providers/ahujasid/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Cursor Talk to Figma MCP](https://mcpnavi.jp/servers/talk-to-figma-mcp/) ― Figma プラグインと WebSocket サーバーを介して、AI エージェントから Figma のデザインを読み、変更するためのサーバー。（[公式サイト](https://www.figma.com/community/plugin/1485687494525374295/cursor-talk-to-figma-mcp-plugin)）
  - 提供元: [Grab](https://mcpnavi.jp/providers/grab/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [draw.io MCP](https://mcpnavi.jp/servers/drawio-mcp/) ― AI エージェントへの指示から draw.io の図（フローチャートなど）を作り、編集できる形で返す draw.io の公式サーバー。リモートサーバーとローカル版がある。（[公式サイト](https://www.drawio.com/mcp/)）
  - 提供元: [draw.io Ltd](https://mcpnavi.jp/providers/drawio-ltd/) / 提供形態: URLで接続、自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Drawago](https://mcpnavi.jp/servers/drawago/) ― オンラインの共同ホワイトボード Drawago のボードに、AI エージェントから図を描いて編集する公式リモートサーバー。描いた図はチームがブラウザで同時に編集できる。OAuth または API キーで接続する。（[公式サイト](https://drawago.com/en/)）
  - 提供元: [SEBO - FZCO](https://mcpnavi.jp/providers/sebo-fzco/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月24日
- [Kite](https://mcpnavi.jp/servers/kite/) ― AI エージェントと人が同じキャンバスでデザインを作成、編集するデザインツール Kite のリモートサーバー。OAuth でサインインして使う。（[公式サイト](https://kite.new/)）
  - 提供元: [Kite Design, LLC](https://mcpnavi.jp/providers/kite-design-llc/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Miro MCP Server](https://mcpnavi.jp/servers/miro-mcp/) ― Miro のボードの要約、検索、作成や図の生成、コメントへの対応を AI エージェントから行う Miro の公式リモートサーバー。無料チームを含むすべてのプランで使える。（[公式サイト](https://miro.com/)）
  - 提供元: [RealtimeBoard Inc.](https://mcpnavi.jp/providers/realtimeboard-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Toolbox POD](https://mcpnavi.jp/servers/toolbox-pod/) ― オリジナルデザインの T シャツやパーカーを AI エージェントからデザインし、見積もり、注文するリモートサーバー。発送先は米国内に限られる。（[公式サイト](https://toolboxpod.com/)）
  - 提供元: [Toolbox Brands LLC](https://mcpnavi.jp/providers/toolbox-brands-llc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Unity MCP](https://mcpnavi.jp/servers/unity-mcp/) ― Unity エディタをエージェントから操作するサーバー。（[公式サイト](https://coplaydev.github.io/unity-mcp/)）
  - 提供元: [CoplayDev](https://mcpnavi.jp/providers/coplaydev/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="others-data-analytics"></a>データ分析

- [AIData.Broker](https://mcpnavi.jp/servers/aidata-broker/) ― AI 学習データの公開価格、市場相場、買い手とその条件、ライセンス契約、訴訟と判決を、出典付きで AI エージェントから読むリモートサーバー。（[公式サイト](https://aidata.broker/)）
  - 提供元: [O-mega Enterprise, Inc.](https://mcpnavi.jp/providers/o-mega-enterprise-inc/) / 提供形態: URLで接続 / 認証方式: なし、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [AntV Chart MCP](https://mcpnavi.jp/servers/antv-chart-mcp/) ― 25 種類以上のグラフを生成する可視化サーバー。（[公式サイト](https://github.com/antvis/mcp-server-chart)）
  - 提供元: [AntV](https://mcpnavi.jp/providers/antv/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Axiora MCP Server](https://mcpnavi.jp/servers/axiora-mcp-server/) ― 4,000 社以上の日本企業データにアクセスする 33 ツールのサーバー。（[公式サイト](https://axiora.dev)）
  - 提供元: [axioradev](https://mcpnavi.jp/providers/axioradev/) / 提供形態: URLで接続、自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Confluent Cloud managed MCP server](https://mcpnavi.jp/servers/confluent-cloud-managed-mcp/) ― Confluent Cloud のクラスター、Kafka トピック、スキーマ、Flink SQL を AI エージェントから扱う Confluent のマネージドリモートサーバー。グローバルとリージョン別のエンドポイントがある。（[公式サイト](https://docs.confluent.io/cloud/current/ai/ai-tools/managed-mcp-server.html)）
  - 提供元: [Confluent, Inc.](https://mcpnavi.jp/providers/confluent-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [e-Stat MCP (ajtgjmdjp)](https://mcpnavi.jp/servers/e-stat-mcp-ajtgjmdjp/) ― 政府統計の総合窓口 e-Stat の API を扱うクライアント兼サーバー。（[リポジトリ](https://github.com/ajtgjmdjp/estat-mcp)）
  - 提供元: [ajtgjmdjp](https://mcpnavi.jp/providers/ajtgjmdjp/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [EarlyLore](https://mcpnavi.jp/servers/earlylore/) ― プロダクトの検索と比較、市場の動向、デザインの傾向、需要のある分野など、プロダクト調査のデータを AI エージェントから読むリモートサーバー。ツールの呼び出しには API キーが必要。（[公式サイト](https://earlylore.com/)）
  - 提供元: [Kai Jiang](https://mcpnavi.jp/providers/kai-jiang/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月24日
- [Fivetran MCP Server](https://mcpnavi.jp/servers/fivetran-mcp/) ― Fivetran のコネクションと同期の状態を AI エージェントから確認、操作する Fivetran の公式サーバー。ホスト型のリモート版はパブリックプレビューで、追加料金なし。手元で動かす版もある。（[公式サイト](https://fivetran.com/docs/mcp-server)）
  - 提供元: [Fivetran Inc.](https://mcpnavi.jp/providers/fivetran-inc/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Hailab Japan Company Data](https://mcpnavi.jp/servers/hailab-japan-company-data/) ― gBizINFO の公開データから、日本企業の信用情報、財務、補助金、調達を検索するサーバー。
  - 提供元: [HOTAgithub](https://mcpnavi.jp/providers/hotagithub/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [houan MCP](https://mcpnavi.jp/servers/houan-mcp/) ― 国立国会図書館の国会会議録 API から、衆参の議案情報と委員会質疑を検索するサーバー。（[リポジトリ](https://github.com/SHAYOUWORLD/houan-mcp)）
  - 提供元: [SHAYOUWORLD](https://mcpnavi.jp/providers/shayouworld/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Company Leads MCP](https://mcpnavi.jp/servers/japan-company-leads-mcp/) ― gBizINFO から、規模、資本金、所在地、補助金履歴で 100 万社以上を検索するサーバー。（[リポジトリ](https://github.com/easakura/japan-company-leads-mcp)）
  - 提供元: [easakura](https://mcpnavi.jp/providers/easakura/) / 提供形態: 不明 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Parliament Search MCP](https://mcpnavi.jp/servers/japan-parliament-search-mcp/) ― 1947 年以降の国会審議の議事録を、発言と質疑の単位で検索するサーバー。（[リポジトリ](https://github.com/easakura/japan-parliament-search-mcp)）
  - 提供元: [easakura](https://mcpnavi.jp/providers/easakura/) / 提供形態: 不明 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Real Estate MCP](https://mcpnavi.jp/servers/japan-real-estate-mcp/) ― 日本の不動産取引価格、公示地価、空室、ハザード、用途地域をまとめて返すサーバー。
  - 提供元: [KoumeKoubou](https://mcpnavi.jp/providers/koumekoubou/) / 提供形態: URLで接続 / 認証方式: 不明 / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年09月13日
- [Japan Real Estate MCP](https://mcpnavi.jp/servers/japan-real-estate-mcp-2/) ― 国土交通省のデータから、日本の不動産取引価格と公示地価を検索するサーバー。（[リポジトリ](https://github.com/easakura/japan-real-estate-mcp)）
  - 提供元: [easakura](https://mcpnavi.jp/providers/easakura/) / 提供形態: 不明 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Subsidy Search MCP](https://mcpnavi.jp/servers/japan-subsidy-search-mcp/) ― 公式の jGrants データから、補助金の締切、金額、対象要件を検索するサーバー。（[リポジトリ](https://github.com/easakura/japan-subsidy-search-mcp)）
  - 提供元: [easakura](https://mcpnavi.jp/providers/easakura/) / 提供形態: 不明 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Travel MCP](https://mcpnavi.jp/servers/japan-travel-mcp/) ― 47 都道府県、1,741 市区町村の観光データを多言語で返すサーバー。（[リポジトリ](https://github.com/ookami0210/japan-travel-mcp)）
  - 提供元: [ookami0210](https://mcpnavi.jp/providers/ookami0210/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [JP Data MCP](https://mcpnavi.jp/servers/jp-data-mcp/) ― 法人番号の検証と国税庁の法人情報を、無料のローカルサーバーで提供。（[リポジトリ](https://github.com/kimotostudio/jp-data-mcp)）
  - 提供元: [kimotostudio](https://mcpnavi.jp/providers/kimotostudio/) / 提供形態: 自分で動かす / 認証方式: なし、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Mixpanel MCP](https://mcpnavi.jp/servers/mixpanel-mcp/) ― Mixpanel のインサイト、ファネル、リテンションのクエリやダッシュボード、機能フラグを AI エージェントから扱う公式リモートサーバー。利用は 1 ユーザーあたり 1 時間 600 リクエストまで。（[公式サイト](https://mixpanel.com/)）
  - 提供元: [Mixpanel, Inc.](https://mcpnavi.jp/providers/mixpanel-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [OMOPHub](https://mcpnavi.jp/servers/omophub/) ― OHDSI の OMOP 標準ボキャブラリ（SNOMED CT、ICD-10、LOINC、RxNorm など）の医療用語を AI エージェントから検索し、対応付けるサーバー。リモート接続と npm パッケージの両方がある。（[公式サイト](https://omophub.com/)）
  - 提供元: [OMOPHub](https://mcpnavi.jp/providers/omophub/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [RobotTraining.jobs](https://mcpnavi.jp/servers/robottraining-jobs/) ― ロボットの遠隔操作、デモンストレーションのデータ収集、自動運転車やドローンの試験など、ロボット訓練の求人と時給を検索するリモートサーバー。（[公式サイト](https://robottraining.jobs/)）
  - 提供元: [O-mega Enterprise, Inc.](https://mcpnavi.jp/providers/o-mega-enterprise-inc/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [ガチ得 Japan Data API](https://mcpnavi.jp/servers/japan-data-api/) ― 家賃、地価、ハザード、アクセシビリティなど、公的データを AI エージェント向けに返すサーバー。（[公式サイト](https://api.gachi-tokusuru.com)）
  - 提供元: [ガチ得（gachi-tokusuru.com）](https://mcpnavi.jp/providers/gachi-tokusuru/) / 提供形態: URLで接続 / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: あり / 情報確認日: 2026年12月23日
- [統計ダッシュボード MCP](https://mcpnavi.jp/servers/statdb-mcp-server/) ― 総務省統計局の統計ダッシュボード API から約 6,000 系列のデータを、API キーなしで取得するサーバー。（[リポジトリ](https://github.com/kameday1979/statdb-mcp-server)）
  - 提供元: [kameday1979](https://mcpnavi.jp/providers/kameday1979/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年09月13日

### <a name="others-ai-ml"></a>AI・機械学習

- [DeepL MCP Server](https://mcpnavi.jp/servers/deepl-mcp-server/) ― DeepL API でテキストを翻訳し、言い換えるための公式ローカルサーバー。DeepL API キーが必要。（[公式サイト](https://github.com/DeepL/deepl-mcp-server)）
  - 提供元: [DeepL SE](https://mcpnavi.jp/providers/deepl-se/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Hugging Face MCP Server](https://mcpnavi.jp/servers/hugging-face-mcp-server/) ― Hugging Face Hub のモデル、データセット、Spaces を検索する公式サーバー。（[リポジトリ](https://github.com/huggingface/hf-mcp-server)）
  - 提供元: [Hugging Face](https://mcpnavi.jp/providers/hugging-face/) / 提供形態: URLで接続、自分で動かす / 認証方式: OAuth 2.1、APIキー、なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Kinovi](https://mcpnavi.jp/servers/kinovi/) ― AI モデルの一覧とパラメーターを調べ、費用を見積もり、生成タスクを実行して結果を受け取るリモートサーバー。MCP サーバーはベータ版で、料金はクレジットの従量課金。（[公式サイト](https://kinovi.ai/)）
  - 提供元: [Vixion Technology Limited](https://mcpnavi.jp/providers/vixion-technology-limited/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Mercari JP MCP](https://mcpnavi.jp/servers/mercari-jp-mcp/) ― メルカリ (jp.mercari.com) の商品情報をリアルタイムに取得するサーバー。（[リポジトリ](https://github.com/moikdev/mercari-jp-mcp)）
  - 提供元: [msr2903](https://mcpnavi.jp/providers/msr2903/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Modelflare MCP Server](https://mcpnavi.jp/servers/modelflare-mcp/) ― AI モデルの API を中継するサービス Modelflare で使える画像モデルと動画モデルを、AI エージェントから呼び出すローカルサーバー。画像の生成と編集、動画の生成と保存ができ、料金は使用量に応じて Modelflare の残高から引かれる。（[公式サイト](https://modelflare.dev/)）
  - 提供元: [Havenbyte LLC](https://mcpnavi.jp/providers/havenbyte-llc/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月24日
- [OpenAny](https://mcpnavi.jp/servers/openany/) ― 多数の外部 API と AI モデルを 1 つの接続先から検索し、仕様を確かめて呼び出すリモートサーバー。料金は前払いの従量課金。（[公式サイト](https://openany.si/)）
  - 提供元: [Alephant AI LLC](https://mcpnavi.jp/providers/alephant-ai-llc/) / 提供形態: URLで接続 / 認証方式: なし、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Pinecone MCP](https://mcpnavi.jp/servers/pinecone-mcp/) ― Pinecone のインデックスを検索・管理するサーバー。（[リポジトリ](https://github.com/pinecone-io/pinecone-mcp)）
  - 提供元: [Pinecone](https://mcpnavi.jp/providers/pinecone/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Potto Japan](https://mcpnavi.jp/servers/potto-japan/) ― JLPT の級別に整理した日本語データ (漢字、語彙、文法、歴史) を返すサーバー。（[公式サイト](https://potto.app/developers/)）
  - 提供元: [Potto](https://mcpnavi.jp/providers/potto/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Qdrant MCP](https://mcpnavi.jp/servers/qdrant-mcp/) ― Qdrant をベクトル記憶として使う公式サーバー。（[公式サイト](https://qdrant.tech)）
  - 提供元: [Qdrant](https://mcpnavi.jp/providers/qdrant/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: なし / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Replicate MCP](https://mcpnavi.jp/servers/replicate-mcp/) ― Replicate のモデルを AI エージェントから検索、実行するための公式サーバー。ローカル版は API トークンで動き、リモート版は mcp.replicate.com の手順で設定する。（[公式サイト](https://replicate.com/docs/reference/mcp)）
  - 提供元: [Replicate, LLC](https://mcpnavi.jp/providers/replicate-llc/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Spotify MCP](https://mcpnavi.jp/servers/spotify-mcp/) ― Spotify の再生と検索を扱うサーバー。（[リポジトリ](https://github.com/varunneal/spotify-mcp)）
  - 提供元: [varunneal](https://mcpnavi.jp/providers/varunneal/) / 提供形態: 自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="others-productivity"></a>生産性

- [Aident Loadout](https://mcpnavi.jp/servers/aident-loadout/) ― 連携したアプリの操作（Action）と Skill を、1 つのリモートサーバーから AI エージェントに提供するサービス。認証情報は Aident Vault が管理し、実行した操作は Audit に記録される。（[公式サイト](https://aident.ai/)）
  - 提供元: [Aident AI, LLC](https://mcpnavi.jp/providers/aident-ai-llc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Calendly MCP Server](https://mcpnavi.jp/servers/calendly-mcp-server/) ― Calendly のイベントタイプ、空き時間、予約の作成とキャンセルを AI エージェントから扱う公式リモートサーバー。Calendly がホストし、セルフホストには対応しない。（[公式サイト](https://developer.calendly.com/calendly-mcp-server)）
  - 提供元: [Calendly](https://mcpnavi.jp/providers/calendly/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Docusign MCP サーバー](https://mcpnavi.jp/servers/docusign-mcp/) ― Docusign のエンベロープの送信と状況の確認、ワークフローの操作、契約書の検索を AI エージェントから行う Docusign の公式リモートサーバー。使えるツールはプランによって異なる。（[公式サイト](https://www.docusign.com/)）
  - 提供元: [Docusign, Inc.](https://mcpnavi.jp/providers/docusign-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [HA-MCP](https://mcpnavi.jp/servers/ha-mcp/) ― Home Assistant の機器、オートメーション、ダッシュボードなどを AI エージェントから管理するコミュニティ製サーバー。Home Assistant の統合として入れるほか、uvx や Docker でも動く。（[公式サイト](https://homeassistant-ai.github.io/ha-mcp/)）
  - 提供元: [homeassistant-ai](https://mcpnavi.jp/providers/homeassistant-ai/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Home Assistant MCP Server](https://mcpnavi.jp/servers/home-assistant-mcp-server/) ― Home Assistant に組み込まれたサーバーで、家の状態の読み取りと機器の操作を AI エージェントから行う。各インスタンスの /api/mcp に接続する。（[公式サイト](https://www.home-assistant.io/integrations/mcp_server/)）
  - 提供元: [Open Home Foundation](https://mcpnavi.jp/providers/open-home-foundation/) / 提供形態: 不明 / 認証方式: OAuth 2.0 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Calendar MCP](https://mcpnavi.jp/servers/japan-calendar-mcp/) ― 日本の祝日、営業日、和暦を計算するサーバー。（[リポジトリ](https://github.com/nagarex/japan-calendar-mcp)）
  - 提供元: [nagarex](https://mcpnavi.jp/providers/nagarex/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Kurodyne Catalog](https://mcpnavi.jp/servers/kurodyne-catalog/) ― AI エージェント用のスキル、ソフトウェア、テンプレートなどを扱うマーケットプレイス Kurodyne の商品を、AI エージェントから検索して比較するリモートサーバー。読み取り専用で購入はできず、アカウントも不要。（[公式サイト](https://kurodyne.com/)）
  - 提供元: [Kurodyne LLC](https://mcpnavi.jp/providers/kurodyne-llc/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月24日
- [Make MCP Server](https://mcpnavi.jp/servers/make-mcp-server/) ― Make のシナリオを AI エージェントから実行し、管理するための公式リモートサーバー。シナリオの実行はすべてのプランで使え、管理ツールは有料プランが必要。（[公式サイト](https://developers.make.com/mcp-server)）
  - 提供元: [Celonis, Inc.](https://mcpnavi.jp/providers/celonis-inc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Microsoft 365 MCP](https://mcpnavi.jp/servers/microsoft-365-mcp/) ― Microsoft 365 のメール、予定表、ファイルを扱うサーバー。（[リポジトリ](https://github.com/softeria/ms-365-mcp-server)）
  - 提供元: [softeria](https://mcpnavi.jp/providers/softeria/) / 提供形態: 自分で動かす / 認証方式: OAuth 2.1 / 国内法人: なし / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [n8n MCP](https://mcpnavi.jp/servers/n8n-mcp/) ― n8n のワークフローをエージェントから組み立てるサーバー。（[公式サイト](https://www.n8n-mcp.com/)）
  - 提供元: [czlonkowski](https://mcpnavi.jp/providers/czlonkowski/) / 提供形態: 自分で動かす / 認証方式: OAuth 2.1、APIキー / 国内法人: なし / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [n8n MCP Server（インスタンス内蔵）](https://mcpnavi.jp/servers/n8n-instance-mcp/) ― n8n のワークフローを AI エージェントから検索、実行、作成するための、n8n インスタンスに組み込まれた公式サーバー。エンドポイントは各インスタンスの URL で、末尾が /mcp-server/http になる。（[公式サイト](https://docs.n8n.io/advanced-ai/accessing-n8n-mcp-server/)）
  - 提供元: [n8n GmbH](https://mcpnavi.jp/providers/n8n-gmbh/) / 提供形態: 不明 / 認証方式: OAuth 2.1、APIキー / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [NeverApply](https://mcpnavi.jp/servers/neverapply/) ― 求人の検索とマッチング、応募状況の確認、履歴書の調整、面接の準備、利用者が承認した求人への応募を AI エージェントから行うリモートサーバー。（[公式サイト](https://neverapply.co/)）
  - 提供元: [Kasovy LLC](https://mcpnavi.jp/providers/kasovy-llc/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、なし / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Zapier MCP](https://mcpnavi.jp/servers/zapier-mcp/) ― Zapier 経由で数千のアプリの操作を提供するリモートサーバー。（[公式サイト](https://docs.zapier.com/mcp)）
  - 提供元: [Zapier](https://mcpnavi.jp/providers/zapier/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="others-maps-location"></a>地図・位置情報

- [Japan Atlas MCP](https://mcpnavi.jp/servers/japan-atlas-mcp/) ― 日本の住所正規化と国土地理院の標高検索を行うサーバー。API キーが不要。（[公式サイト](https://weilunli.me/)）
  - 提供元: [b84330808](https://mcpnavi.jp/providers/b84330808/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Utils MCP](https://mcpnavi.jp/servers/japan-utils-mcp/) ― 和暦変換、ローマ字、祝日、郵便番号、かな、氏名分割など、日本向けのユーティリティをまとめたサーバー。（[リポジトリ](https://github.com/vivek081166/japan-utils-mcp)）
  - 提供元: [vivek081166（東京）](https://mcpnavi.jp/providers/vivek081166/) / 提供形態: 自分で動かす / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Japan Weather MCP](https://mcpnavi.jp/servers/japan-weather-mcp/) ― 日本の天気を返すサーバー。（[リポジトリ](https://github.com/kakarsatoshi-bot/japan-weather-mcp)）
  - 提供元: [kakarsatoshi-bot](https://mcpnavi.jp/providers/kakarsatoshi-bot/) / 提供形態: URLで接続 / 認証方式: 不明 / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [JP Weather MCP](https://mcpnavi.jp/servers/jp-weather-mcp/) ― 日本の天気を返すサーバー。（[公式サイト](http://hiroaqii.dev)）
  - 提供元: [hiroaqii](https://mcpnavi.jp/providers/hiroaqii/) / 提供形態: 自分で動かす / 認証方式: 不明 / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [ガチラーメン MCP](https://mcpnavi.jp/servers/gachi-ramen-mcp/) ― 62,000 店以上のラーメン店を、47 都道府県、位置検索、系統分類、閉店追跡つきで返すサーバー。認証不要。（[公式サイト](https://ramen.gachi-tokusuru.com/story)）
  - 提供元: [eng213035](https://mcpnavi.jp/providers/eng213035/) / 提供形態: URLで接続 / 認証方式: なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="others-media"></a>メディア

- [Japan Ani Search MCP](https://mcpnavi.jp/servers/japan-ani-search-mcp/) ― アニメとマンガ 50 万件以上を検索し、キャラクター情報と季節チャートを返すサーバー。（[リポジトリ](https://github.com/hirofumitorato/japan-ani-search-mcp)）
  - 提供元: [hirofumitorato](https://mcpnavi.jp/providers/hirofumitorato/) / 提供形態: 自分で動かす / 認証方式: APIキー / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
- [Kling MCP](https://mcpnavi.jp/servers/kling-ai-mcp/) ― Kling AI の画像生成と動画生成を AI エージェントから実行し、生成タスクの状況と結果を取得するリモートサーバー。Kling のアカウントで OAuth サインインし、有料のクレジットを使う。（[公式サイト](https://kling.ai/)）
  - 提供元: [Kling AI Pte. Ltd.](https://mcpnavi.jp/providers/kling-ai-pte-ltd/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 不明 / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年11月26日
- [TalkPix](https://mcpnavi.jp/servers/talkpix/) ― 人物の写真と台本から口の動きを合わせた動画を、商品写真から短い紹介動画を作るリモートサーバー。前払いのクレジットを使い、無料の試用はない。（[公式サイト](https://www.talkpix.ai/)）
  - 提供元: [Ege Alp](https://mcpnavi.jp/providers/ege-alp/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1 / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日

### <a name="others-infrastructure"></a>インフラ・IaC

- [StableDomains](https://mcpnavi.jp/servers/stabledomains/) ― ドメインの検索、購入、更新、移管、DNS の設定、失効が近いドメインの調査を AI エージェントから行うリモートサーバー。代金は USDC、USDT またはカードで支払う。（[公式サイト](https://stabledomains.net/)）
  - 提供元: [Tim Johnson](https://mcpnavi.jp/providers/tim-johnson/) / 提供形態: URLで接続 / 認証方式: OAuth 2.1、APIキー、なし / 国内法人: 対象外（個人） / 日本語ドキュメント: 不明 / 日本語サポート: 不明 / 情報確認日: 2026年12月23日
