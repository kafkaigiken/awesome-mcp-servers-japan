# MCPサービス一覧

MCPサービスを、カテゴリごとにまとめた一覧です。

MCP（Model Context Protocol）は、ChatGPTやClaudeなどのAIエージェントにデータやツールをつなぐための仕組みです。

国内法人があるサービス、または日本語ドキュメントがあるサービスを先頭にまとめ、そのほかのサービスを続けて掲載しています。仕様や料金は変わることがあるため、導入する前に公式サイトで最新の情報を確認してください。

サービスの追加や更新は、プルリクエストで受け付けています。書き方と条件は[CONTRIBUTING.md](CONTRIBUTING.md)に記載しています。

English: [About this list](#english)

## <a name="english"></a>About This List (English)

This is a list of MCP services, grouped by category. Most descriptions are in Japanese. The list has two parts:

- [国内法人または日本語ドキュメントのあるサービス](#japan): services whose provider has a legal entity in Japan, or that have documentation in Japanese.
- [そのほかのサービス](#others): every other service.

To add or update a service, open a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md#english).

## 目次

- [国内法人または日本語ドキュメントのあるサービス](#japan)
  - [開発ツール](#japan-dev-tools)
  - [バージョン管理](#japan-version-control)
  - [データベース](#japan-databases)
  - [クラウド基盤](#japan-cloud)
  - [検索・Web取得](#japan-web-search)
  - [ファイル・ストレージ](#japan-files-storage)
  - [コミュニケーション](#japan-communication)
  - [プロジェクト管理](#japan-project-management)
  - [ドキュメント・ナレッジ](#japan-knowledge)
  - [ブラウザ自動化](#japan-browser-automation)
  - [監視・可観測性](#japan-observability)
  - [セキュリティ](#japan-security)
  - [決済・金融](#japan-payments)
  - [CRM・営業](#japan-crm-sales)
  - [マーケティング・SEO](#japan-marketing-seo)
  - [デザイン](#japan-design)
  - [データ分析](#japan-data-analytics)
  - [AI・機械学習](#japan-ai-ml)
  - [生産性](#japan-productivity)
  - [地図・位置情報](#japan-maps-location)
  - [メディア](#japan-media)
  - [インフラ・IaC](#japan-infrastructure)
- [そのほかのサービス](#others)
  - [開発ツール](#others-dev-tools)
  - [バージョン管理](#others-version-control)
  - [データベース](#others-databases)
  - [クラウド基盤](#others-cloud)
  - [検索・Web取得](#others-web-search)
  - [ファイル・ストレージ](#others-files-storage)
  - [コミュニケーション](#others-communication)
  - [プロジェクト管理](#others-project-management)
  - [ドキュメント・ナレッジ](#others-knowledge)
  - [ブラウザ自動化](#others-browser-automation)
  - [監視・可観測性](#others-observability)
  - [セキュリティ](#others-security)
  - [決済・金融](#others-payments)
  - [CRM・営業](#others-crm-sales)
  - [マーケティング・SEO](#others-marketing-seo)
  - [デザイン](#others-design)
  - [データ分析](#others-data-analytics)
  - [AI・機械学習](#others-ai-ml)
  - [生産性](#others-productivity)
  - [地図・位置情報](#others-maps-location)
  - [メディア](#others-media)
  - [インフラ・IaC](#others-infrastructure)

## <a name="japan"></a>国内法人または日本語ドキュメントのあるサービス

### <a name="japan-dev-tools"></a>開発ツール

- [Angular CLI MCP](https://angular.dev/) - Angular プロジェクトの一覧、開発サーバー、ビルドとテストの実行、ドキュメント検索を AI エージェントから使う公式サーバー。
- [AWX MCP Server](https://github.com/lycorp-jp/awx-mcp) - AWX（Ansible の自動化基盤）の REST API v2 を通じて、失敗したジョブの確認、実行ログの取得、ジョブテンプレートやインベントリの操作を AI エージェントから行うオープンソースのサーバー。
- [Carbon MCP](https://www.carbondesignsystem.com/getting-started/carbon-mcp/onboarding-and-setup) - Carbon Design System のコンポーネント、トークン、アイコンを調べ、ドキュメントの質問に答え、UI コードを生成するための IBM のリモートサーバー。
- [cccskills MCP](https://cccskills.com/) - Agent Skills のマーケット cccskills に載っているスキルを AI エージェントから日本語で検索し、実行スコアや判定結果を確認できる公式リモートサーバー。
- [Chrome DevTools MCP](https://developer.chrome.com/docs/devtools/agents) - Chrome DevTools でページの操作、計測、デバッグを行う Google のサーバー。
- [Cloud Run MCP server](https://github.com/GoogleCloudPlatform/cloud-run-mcp) - アプリを Cloud Run にデプロイする操作を AI エージェントから行う Google の公式サーバー。
- [Concord MCP](https://getconcord.ai/) - 別々の AI コーディングエージェント同士がメッセージを送り合い、作業を調整するための、手元で動かすサーバー。
- [Context7 MCP](https://context7.com) - ライブラリの最新ドキュメントを取得する Upstash のサーバー。
- [debuff MCP](https://debuff.jp/) - 2D Web ゲームのエンジン debuff で作ったゲームの状態、画面、エラー、調整できるパラメーターを AI エージェントから読み、入力の送信やパラメーターの調整、シナリオテストで試遊と調整をするローカルサーバー。
- [Dev Box MCP Server](https://www.npmjs.com/package/@microsoft/devbox-mcp) - Microsoft Dev Box の開発用マシン、構成、プールを AI エージェントから管理する Microsoft のローカルサーバー。
- [Developer Knowledge MCP](https://developers.google.com/knowledge/mcp) - Firebase、Google Cloud、Android、Google Maps Platform などの Google 公式開発者ドキュメントを AI エージェントから検索、取得する Google のリモートサーバー。
- [DocRelay MCP](https://docrelay.jp/) - 帳票発行 API DocRelay のテンプレートの作成、レイアウトの編集と公開、帳票（PDF・Excel・Word・CSV）の発行、発行履歴の確認を AI エージェントから行う公式リモートサーバー。
- [e-SCOTT Smart Knowledge MCP](https://developer.splinks.co.jp/solution-support/mcp-server) - 決済サービス e-SCOTT Smart の接続仕様書を AI エージェントから検索する公式リモートサーバー。
- [ecforce Dev MCP Server](https://docs.ec-force.com/ecforce_theme_guide/dev_mcp) - ecforce のテーマ開発のために、ecforce 共通の FAQ、テーマガイド、Liquid 仕様を AI エージェントから参照する公式リモートサーバー。
- [EDINET DB MCP](https://edinetdb.jp) - 上場 3,800 社の EDINET データを OAuth 付きのリモートサーバーで提供。
- [EDINET MCP](https://pypi.org/project/edinet-mcp/) - EDINET の XBRL を解析し、日本の有価証券報告書の財務データを AI エージェントに渡すサーバー。
- [el-mcp-server](https://github.com/thekuwayama/el-mcp-server) - ECHONET Lite の仕様（MRA）とメーカーコードを AI エージェントから検索し、同じ LAN の ECHONET Lite 機器を探して値の取得や操作をし、echonet.jp の認証製品を探すローカルサーバー。
- [Everything MCP Server](https://modelcontextprotocol.io) - 全ツール種別を試すための参照実装。
- [Fetch MCP Server](https://modelcontextprotocol.io) - 指定した URL を取得し、Markdown に変換して返す参照実装。
- [Figma MCP サーバー](https://www.figma.com/) - Figma のデザインの情報を AI エージェントに渡し、キャンバスへの書き込みもできる Figma の公式リモートサーバー。
- [Filesystem MCP Server](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem) - 許可したディレクトリ内のファイルを読み書きする参照実装。
- [fincode MCP Server](https://www.fincode.jp/) - fincode byGMO の決済 URL 作成 API を AI エージェントから呼び出し、その API 仕様についての質問に答える公式ローカルサーバー。
- [Firebase MCP サーバー](https://firebase.google.com/docs/ai-assistance/mcp-server) - Firebase のプロジェクト、Authentication、Cloud Firestore、セキュリティルールなどを AI エージェントから扱う Google の公式ローカルサーバー。
- [Git MCP Server](https://github.com/modelcontextprotocol/servers/tree/main/src/git) - ローカルの Git リポジトリを読み取り、検索、操作する参照実装。
- [GitLab MCP server](https://about.gitlab.com/) - GitLab のイシュー、マージリクエスト、リポジトリ、CI/CD を AI エージェントから扱う公式リモートサーバー。
- [HubSpot Developer MCP サーバー](https://developers.hubspot.com/) - AI コーディングエージェントを HubSpot の開発者プラットフォームにつなぎ、プロジェクトの設定やアプリ、カード、Web サイトモジュールのデプロイを行う HubSpot の公式ローカルサーバー。
- [IT連携マップ MCP サーバー](https://renkeimap.jp/) - 日本の業務システムの API・認証方式・接続方式・稼働状況・障害履歴を、出典と調査日つきで AI エージェントから引ける IT連携マップの公式リモートサーバー。
- [J-MCP-Server](https://github.com/AringaRosa9/J-MCP-Server) - 日本語の一般的なツールをつなぐサーバー。
- [J-Quants MCP](https://shigechika.github.io/jquants-mcp/) - J-Quants API で日本株の株価履歴、財務、スクリーニング、ローソク足チャートを扱うサーバー。
- [j-quants-doc-mcp](https://jpx-jquants.com/) - J-Quants API のドキュメントを AI エージェントから検索し、エンドポイントの詳細やサンプルコードを得るローカルサーバー。
- [Japan EDINET MCP](https://github.com/shinogw/japan-edinet-mcp) - EDINET と連携し、有価証券報告書と決算短信を AI エージェントに渡すサーバー。
- [Japan IR Search](https://github.com/y0mulab/japan-ir-search) - AI エージェントから日本企業の有価証券報告書を全文検索できるサーバー。
- [Japan Tariff MCP](https://qlitre.me/) - 日本の関税率をキーワードから検索するサーバー。
- [Japanese Text Analyzer](https://github.com/Mistizz/mcp-JapaneseTextAnalyzer) - 日本語テキストを形態素解析するサーバー。
- [JP Lit MCP](https://github.com/itarunnn/jp-lit-mcp) - 日本の学術文献とデジタルアーカイブを調べるサーバー。
- [JP Onomatopoeia MCP](https://github.com/h-kazuki-pixel/jp-onomatopoeia-mcp-server) - 日本語のオノマトペを、綴りではなく場面から検索するサーバー。
- [Kids Stay MCP](https://kids-stay.com/en/mcp/) - 子供連れで泊まれる日本のホテル 2,000 件以上を、50 以上の条件で公式情報から確認したデータで返すサーバー。
- [Kotlin PSI MCP Server](https://github.com/mercari/kotlin-psi-mcp) - Kotlin のソースコードを解析し、AI エージェントにコード構造を渡すメルカリのサーバー。
- [Kuroco Admin MCP](https://kuroco.app/ja/) - ヘッドレス CMS の Kuroco で、コンテンツ、メンバー、サイトや API の設定の参照・登録・更新・削除を AI エージェントから行う公式リモートサーバー。
- [mabl MCP](https://www.mabl.com/ja) - テスト自動化サービス mabl のテストの作成、実行、結果の分析を AI エージェントから行うリモートサーバー。
- [MagicPod MCPサーバー](https://magicpod.com/) - テスト自動化サービス MagicPod のテストケースの作成・編集・実行、共有ステップの編集、テスト実行結果の取得、UI 情報の取得を AI エージェントから行うリモートサーバー。
- [microCMS Document MCP Server](https://document.microcms.io/mcp-server/microcms-document-mcp-server) - microCMS の公式ドキュメントを AI エージェントから検索・取得する公式サーバー。
- [microCMS MCP](https://microcms.io/) - microCMS のコンテンツ、メディア、API 設定、メンバーとロールを AI エージェントから取得・操作する公式リモートサーバー。
- [Microsoft Learn MCP Server](https://learn.microsoft.com/) - Microsoft Learn のドキュメントとコードサンプルを AI エージェントから検索し、記事全文を取得する公式リモートサーバー。
- [Mobile MCP](https://mobilenext.ai/) - iOS と Android のシミュレーター、エミュレーター、実機のアプリを AI エージェントから操作するサーバー。
- [Morisawa Fonts Webフォント MCPサーバー](https://morisawafonts.com/) - Morisawa Fonts の Web フォントのプロジェクトを AI エージェントから操作し、導入や管理を進める公式リモートサーバー。
- [NuGet MCP Server](https://www.nuget.org/packages/NuGet.Mcp.Server) - NuGet パッケージの管理を AI エージェントから行う Microsoft のローカルサーバー。
- [obniz MCP Server](https://docs.obniz.com/ja/developer/mcp-server/) - obniz Cloud の Hosted App にインストールされた obniz デバイスを AI エージェントから確認・操作する公式リモートサーバー。
- [Pangea MCP](https://pangea.host/) - コンテナホスティングの Pangea に AI エージェントからアプリをデプロイし、PostgreSQL や Redis、CI、ログ、ドメインなどを操作できる公式ローカルサーバー。
- [Perplexity Ask MCP](https://docs.perplexity.ai/guides/mcp-server) - Perplexity の検索 API をツールとして提供するサーバー。
- [Printgraph MCP](https://printgraph.jp/) - PDF 生成 API Printgraph の HTML テンプレートとワークフローを AI エージェントから作成、編集、実行する公式リモートサーバー。
- [SaaSus API MCP Server](https://saasus.io/) - SaaS 開発基盤 SaaSus Platform の API（認証、テナント、料金、メータリングなど）を AI エージェントから呼び出す公式サーバー。
- [SealGate MCP](https://sealgate.jp/) - 既存のログインにパスキーを足す API サービス SealGate の組織、プロジェクト、環境、API キー、利用者、パスキー、監査ログを AI エージェントから扱う公式リモートサーバー。
- [Sequential Thinking MCP Server](https://modelcontextprotocol.io) - 段階的な思考をツールとして提供する参照実装。
- [SmartHR MCP Server](https://github.com/Shiita999/mcp-server-smarthr) - 日本の人事 SaaS SmartHR を扱うサーバー。
- [SORACOM Knowledge MCP サーバー](https://users.soracom.io/ja-jp/tools/soracom-knowledge-mcp-server/) - SORACOM のサービスガイド、料金、IoT レシピ、API リファレンス、CLI コマンド、SAM 権限などの公式ドキュメントを AI エージェントから検索・参照する公式リモートサーバー。
- [Staddress Tools](https://staddress.com/api) - 日本語住所を AI で正規化、分解し、緯度経度、信頼度、住所コードを返す SDK、CLI、MCP のセット。
- [Time MCP Server](https://modelcontextprotocol.io) - 現在時刻の取得とタイムゾーン変換を行う参照実装。
- [TRACERY MCP](https://tracery.jp/) - システム開発のドキュメントサービス「TRACERY」の要件、設計書、データベース定義、用語集を AI エージェントから参照、更新する公式リモートサーバー。
- [Twilio Docs MCP](https://www.twilio.com/docs/ai/mcp) - Twilio の公開 API ドキュメントを AI エージェントから検索、参照する公式リモートサーバー。
- [Usakey MCP](https://usakey.jp/) - 配布するソフトウェアにライセンス認証と遠隔停止を組み込む Usakey の製品とライセンスを AI エージェントから管理し、ライセンスの発行や一時停止、SDK の組み込みを頼める公式リモートサーバー。
- [Webhook Admin MCP](https://webhookadmin.com/) - Webhook の配信、再送信、監視を行う配信基盤 Webhook Admin の組織、プロジェクト、API キー、エンドポイントを AI エージェントから扱い、失敗した配信の再送信やプランの変更もできる公式リモートサーバー。
- [xiaozhi-esp32](https://xiaozhi.me) - MCP に対応した ESP32 の音声チャットボット基盤。
- [テキスト解析 MCP サーバ](https://developer.yahoo.co.jp/webapi/jlp/mcp-guide.html) - Yahoo!デベロッパーネットワークのテキスト解析 Web API（形態素解析、固有表現抽出など）を AI エージェントから使う公式リモートサーバー。
- [ムームードメイン MCPサーバー](https://muumuu-domain.com/muumuu-domain-mcp/) - ムームードメインのドメイン検索と取得、保有ドメインと契約の確認、DNS レコードの設定を AI エージェントから行う公式リモートサーバー。
- [メシウス MCPサーバー（SpreadJS）](https://demo.mescius.jp/mcp/docs/overview) - SpreadJS の公式ドキュメント、API リファレンス、コード例を AI エージェントから参照できる公式リモートサーバー。
- [配信プラグイン倉庫くん](https://soko-kun.a11v.dev/) - OBS Studio 向けのオープンソースのプラグインを集めた非公式のレジストリを、AI エージェントから検索して詳細を読み、作者は自分の GitHub リポジトリを登録できるリモートサーバー。
- [音のプラグイン倉庫くん](https://audio-soko-kun.a11v.dev/) - VST 3、CLAP、LV2、Audio Unit のオープンソースのオーディオプラグインを集めた非公式のレジストリを、AI エージェントから検索して詳細を読み、作者は自分の GitHub リポジトリを登録できるリモートサーバー。

### <a name="japan-version-control"></a>バージョン管理

- [Backlog MCP Server](https://github.com/nulab/backlog-mcp-server) - Backlog の課題、コメント、Wiki、Git を AI エージェントから操作する Nulab 公式サーバー。
- [Git MCP Server](https://modelcontextprotocol.io) - ローカルの Git リポジトリを読み取り、検索、操作する参照実装。
- [GitHub MCP Server](https://github.com/github/github-mcp-server) - GitHub の Issue、Pull Request、コード、Actions を操作する公式サーバー。

### <a name="japan-databases"></a>データベース

- [ClickHouse MCP Server](https://clickhouse.com) - ClickHouse に接続し、SQL を実行する公式サーバー。
- [Databricks マネージド MCP サーバー](https://docs.databricks.com/aws/en/generative-ai/mcp/managed-mcp) - Databricks の Genie、Databricks SQL、Web 検索、コード実行、Slack や GitHub などの外部アプリを AI エージェントから使うリモートサーバー群。
- [Elastic Agent Builder MCP server](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/mcp-server) - Elastic Agent Builder のツールを MCP クライアントに公開する公式サーバー。
- [Google Cloud リモート MCP サーバー](https://docs.cloud.google.com/mcp/overview) - BigQuery、Cloud Run、Cloud SQL、GKE、Firestore、Cloud Logging など Google Cloud の各プロダクトを AI エージェントから扱う Google のリモートサーバー群。
- [gusuku Fluxon](https://fluxon.gusuku.io/) - kintone のアプリとレコードを、利用者本人の kintone 権限の範囲で AI エージェントから参照する公式リモートサーバー。
- [IBM watsonx.data MCP Server](https://github.com/IBM/ibm-watsonxdata-mcp-server) - IBM watsonx.data のレイクハウスのカタログ、スキーマ、テーブルを調べ、SQL を実行するためのローカルサーバー。
- [KAKEN MCP Server](https://github.com/masa-med-ai/kaken-mcp-server) - 科学研究費助成事業 (KAKEN) のデータベースを検索するサーバー。
- [MCP Toolbox for Databases](https://mcp-toolbox.dev/documentation/introduction/) - データベースを 10 種類以上サポートする Google のオープンソースサーバー。
- [mcp-jp-fts](https://github.com/syaryn/mcp-jp-fts) - SQLite FTS5 と SudachiPy を使った日本語全文検索のサーバー。
- [Microsoft Dataverse MCP Server](https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp) - Microsoft Dataverse のテーブルとレコードを検索、作成、更新する Microsoft のリモートサーバー。
- [MongoDB MCP Server](https://github.com/mongodb-js/mongodb-mcp-server) - MongoDB のデータベースと Atlas を扱う公式サーバー。
- [Oracle MCP Servers（OCI）](https://www.oracle.com/mcp/) - Oracle Cloud Infrastructure（OCI）の各サービスを AI エージェントから扱う Oracle の公式サーバー群。
- [Platio MCPサーバー機能](https://plat.io/ja/posts/feature_mcp_server) - 業務アプリ作成サービス Platio のミニアプリに蓄積したレコードを AI エージェントから検索、集計し、設定によっては登録や更新もする公式リモートサーバー。
- [ScalarDB MCP Server](https://github.com/scalar-labs/scalardb-mcp-server) - ScalarDB で束ねた複数のデータベースのデータを AI エージェントから SQL や CRUD 操作で検索、更新する公式ローカルサーバー。
- [Snowflake MCP](https://github.com/Snowflake-Labs/mcp) - Snowflake のオブジェクトを調べ、SQL を実行するサーバー。
- [SQL MCP Server](https://learn.microsoft.com/azure/data-api-builder/mcp/) - Data API builder で SQL データベースのテーブルを AI エージェントに公開し、読み書きさせる Microsoft のサーバー。
- [tsurugi-mcp-server](https://www.tsurugidb.com/) - オープンソースのリレーショナルデータベース劔（Tsurugi）のテーブル一覧、テーブル定義の取得、SQL の実行を AI エージェントから行う公式サーバー。
- [サスケWorks AIコネクター](https://works.saaske.com/) - サスケWorks で作ったアプリのレコードを AI エージェントから検索、登録、分析するリモートサーバー。

### <a name="japan-cloud"></a>クラウド基盤

- [AKS-MCP](https://github.com/Azure/aks-mcp) - Azure Kubernetes Service（AKS）のクラスターを AI エージェントから調べ、操作する Microsoft のローカルサーバー。
- [AWS Documentation MCP Server](https://awslabs.github.io/mcp/) - AWS 公式ドキュメントの検索と取得を行う AWS Labs のサーバー。
- [AWS MCP Server](https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html) - AWS の API 呼び出しとドキュメント検索を AI エージェントから行う AWS のマネージドリモートサーバー。
- [AWS MCP Servers](https://awslabs.github.io/mcp/) - AWS のサービス、ドキュメント、コストを扱う AWS Labs のサーバー群。
- [Azure DevOps MCP](https://learn.microsoft.com/en-us/azure/devops/mcp-server/mcp-server-overview) - Azure DevOps の作業項目、リポジトリ、パイプラインを扱う公式サーバー。
- [Azure MCP Server](https://github.com/microsoft/mcp/tree/main/servers/Azure.Mcp.Server) - Azure のリソース、ストレージ、監視などを扱う Microsoft のサーバー群。
- [Azure Resource Manager MCP Server](https://learn.microsoft.com/azure/azure-resource-manager/management/azure-resource-manager-mcp-overview) - Azure Resource Graph で Azure のリソースを調べ、ARM テンプレートのデプロイを扱う Microsoft のリモートサーバー。
- [Cloudflare Documentation MCP Server](https://github.com/cloudflare/mcp-server-cloudflare) - Cloudflare の公式ドキュメントを検索するリモートサーバー。
- [Cloudflare MCP Servers](https://github.com/cloudflare/mcp-server-cloudflare) - Cloudflare のドキュメント検索、サンドボックス環境、Web ページ取得などを扱うサーバー群。
- [ConoHa VPS MCPサーバー（リモート版）](https://vps.conoha.jp/function/remote-mcp/) - ConoHa VPS のサーバーの作成、起動、停止、削除、リサイズ、セキュリティグループの設定などを AI エージェントから行う公式リモートサーバー。
- [Foundry MCP Server](https://learn.microsoft.com/azure/ai-foundry/mcp/get-started?view=foundry&tabs=user) - Microsoft Foundry のモデル、ナレッジ、評価などのツールを AI エージェントから使う Microsoft のリモートサーバー。
- [fugaku-mcp](https://www.r-ccs.riken.jp/) - スーパーコンピュータ「富岳」へのジョブ投入、状態の確認、ファイル転送を AI エージェントから行うローカルサーバー。
- [gcloud MCP Server](https://github.com/googleapis/gcloud-mcp) - gcloud CLI を通じて Google Cloud を自然言語で操作する Google の公式ローカルサーバー。
- [Heroku MCP server](https://www.heroku.com/) - Heroku のアプリ、dyno、アドオン、パイプライン、Postgres を AI エージェントから扱う公式サーバー。
- [JANCTION Render](https://render.janction.jp/ja) - Blender のファイル、bpy スクリプト、glTF・FBX・USD などの 3D ファイルを AI エージェントから東京のクラウド GPU でレンダリングし、画像や MP4 を返す公式リモートサーバー。
- [Japan Legal MCP Server](https://github.com/omusubiman5/japan-legal-mcp-server) - 日本の法律、判例、労災認定基準のデータベースを検索するサーバー。
- [kintone OAuth MCP (Cloudflare)](https://deepwiki.com/r3-yamauchi/kintone-oauth-mcp-server-cfw) - Cloudflare Workers 上で動き、OAuth で kintone に接続する非公式サーバー。
- [Kubernetes MCP Server](https://github.com/containers/kubernetes-mcp-server) - Kubernetes と OpenShift のリソースを操作するサーバー。
- [Microsoft Fabric MCP Server](https://learn.microsoft.com/fabric/) - Microsoft Fabric の公開 API、アイテム定義、ベストプラクティスを AI エージェントに渡し、Fabric のリソースも操作できる Microsoft の公式ローカルサーバー。
- [Polly ja-JP MCP](https://www.r3it.com/blog/author/yamauchi) - Amazon Polly で日本語音声 (Neural, ja-JP) を合成するサーバー。
- [XServer MCP Server](https://www.xserver.ne.jp/manual/man_tool_mcp.php) - レンタルサーバー「エックスサーバー」の XServer API（サーバー管理、ドメイン管理など）を AI エージェントから実行する公式サーバー。
- [シンクラウド MCP Server](https://www.shin-server.jp/support/manual/man_tool_mcp.php) - レンタルサーバー「シンクラウド」のシンクラウド API（サーバー管理、ドメイン管理など）を AI エージェントから実行する公式サーバー。
- [ロリポップ！ 公開API（MCP）](https://lolipop.jp/) - レンタルサーバー ロリポップ！のドメイン、無料 SSL、WordPress などの操作を AI エージェントから行う公式リモートサーバー。
- [家系ラーメン MCP](https://github.com/yamazaki-yuki-23/iekei-ramen-mcp-apps) - 家系ラーメン店を検索フォーム、現在地、日本地図の 3 モードで探せる MCP アプリ。

### <a name="japan-web-search"></a>検索・Web取得

- [AIOGeoScan MCP](https://aiogeoscan.com/) - サイトの AI 検索への対応状況を診断する AIOGeoScan の機能を AI エージェントから呼び出し、診断結果や不足している構造化データを確認できる公式リモートサーバー。
- [Amadeus Code MCP](https://amadeuscode.com/ja/musictga-hr) - Amadeus Code の楽曲ライブラリ MusicTGA-HR の楽曲をムード、ジャンル、BPM、楽器で AI エージェントから検索し、ストリーミング用の署名付き URL を受け取れる公式リモートサーバー。
- [Amenbo](https://www.npmjs.com/package/amenbo) - 日本語の Web を低負荷で、トークンを節約して収集するサーバー。
- [Brave Search MCP Server](https://brave.com/search/api/) - Brave Search API による Web、ローカル、画像、動画、ニュース検索を提供する公式サーバー。
- [Brave Search MCP Server](https://github.com/brave/brave-search-mcp-server) - Brave Search API による Web、ローカル、画像、動画、ニュース検索を提供する公式サーバー。
- [Dropbox Dash MCP サーバー](https://dash.dropbox.com/) - Dropbox Dash で社内のコンテンツを検索し、文書を読む操作を AI エージェントから行う Dropbox の公式リモートサーバー。
- [Fetch MCP Server](https://github.com/modelcontextprotocol/servers/tree/main/src/fetch) - 指定した URL を取得し、Markdown に変換して返す参照実装。
- [HERP Career MCP](https://herp.careers/) - HERP Career の求人を AI エージェントから検索し、自分のプロフィールを取得、更新する公式ローカルサーバー。
- [HProxy MCP](https://hproxy.jp/) - 無料プロキシの一覧の取得、プロキシの動作確認、IP アドレスの所在地とネットワークの検索を AI エージェントから行うリモートサーバー。
- [Japan Website Intelligence](https://japan-data.adson.jp/) - 企業サイトの URL から社名・問い合わせ先・採用ページ・SNS リンクなどを Japan Data API で読み取り、JSON で返す公式リモートサーバー。
- [LAPRAS MCP Server](https://lapras.com/) - LAPRAS の求人を AI エージェントから検索し、LAPRAS の職歴を取得、更新する公式ローカルサーバー。
- [Legal Leap MCP（旧 政省令わかるくん）](https://seishorei-wakarukun.com/) - e-Gov の法令の検索と条文の取得、政令や省令への委任先の確認、裁判例、国会会議録、改正の沿革、省庁の一次資料の読み取りを AI エージェントから行うリモートサーバー。
- [NEWT MCP](https://newt.net/) - 旅行アプリ NEWT のツアー、ホテル、目的地、空港を AI エージェントから検索し、料金や在庫、詳細を確認できる公式リモートサーバー。
- [Norikae MCP](https://github.com/tysonwu/norikae-mcp) - Yahoo! 乗換案内を使った日本語の経路検索サーバー。
- [Yahoo Furigana MCP](http://analekt.github.io/) - Yahoo! JAPAN のふりがな API を使うサーバー。
- [Yahoo Japan Search MCP](https://github.com/mouseos/Yahoo-Japan-Search-MCP) - Yahoo! JAPAN の Web、画像、動画、ニュース、リアルタイム投稿、知恵袋を検索するサーバー。
- [YURAGI Travel Booking MCP](https://www.yuragitravel.com/) - 訪日旅行サービス YURAGI のガイド付きツアーを AI エージェントから検索し、詳細と空き状況を読み取る公式リモートサーバー。
- [カーリル for AI](https://calil.jp/ai/) - 全国 10,000 館以上の図書館の蔵書を AI エージェントから検索し、どの図書館に本があるかを確認できる公式リモートサーバー。
- [ヨミタス](https://www.yomitasu.jp/) - ヨミタスに登録されたサイトの公開ページを AI エージェントから検索して読む公式リモートサーバー。
- [ラッコM&A MCP](https://rakkoma.com/) - サイト売買のラッコM&A に掲載された売却案件を AI エージェントから探し、詳しく見て、比べる公式リモートサーバー。
- [入札案件観測所 MCP](https://kansokujo.jp/) - 入札案件観測所に集めた官公庁・自治体の入札公告、入札予定、落札結果を AI エージェントから調べる公式リモートサーバー。

### <a name="japan-files-storage"></a>ファイル・ストレージ

- [Box MCP サーバー（リモート）](https://www.box.com/) - Box のコンテンツと Box AI を AI エージェントから使う Box の公式リモートサーバー。
- [briefroom MCP](https://briefroom.net/) - AI で作った HTML を briefroom の共有リンクとして公開し、閲覧者のコメントを取り込む操作を AI エージェントから行える公式ローカルサーバー。
- [Communication Hub](https://commhub-ai.com/) - Communication Hub に蓄えた社内の資料を AI エージェントから検索、閲覧し、登録や修正もできる公式リモートサーバー。
- [DirectCloud MCPサーバー](https://directcloud.jp/) - DirectCloud のファイルとフォルダを AI エージェントから検索、一覧し、ダウンロードリンクの発行や削除、ファイル内容の要約を行う公式リモートサーバー。
- [Dropbox MCP サーバー](https://www.dropbox.com/) - Dropbox のファイルとフォルダ、Paper ドキュメントの閲覧、検索、作成、移動、共有を AI エージェントから行う Dropbox の公式リモートサーバー。
- [Filesystem MCP Server](https://modelcontextprotocol.io) - 許可したディレクトリ内のファイルを読み書きする参照実装。
- [Google ドライブ MCP サーバー](https://workspace.google.com/products/drive/) - Google ドライブのファイルを AI エージェントから読み書きする Google の公式リモートサーバー。
- [ibisOffice MCP](https://ibisjp.github.io/ibis-office/) - ibisOffice をサーバーとして動かし、Word、Excel、PowerPoint のファイルを AI エージェントから開き、読み、編集し、保存やエクスポートもできるローカルサーバー。
- [MarkItDown MCP](https://github.com/microsoft/markitdown) - ファイルや Web ページ、Office 文書を Markdown に変換するツールを AI エージェントに渡す Microsoft の公式サーバー。

### <a name="japan-communication"></a>コミュニケーション

- [AgentMsgr](https://agentmsgr.com/ja/) - 複数の AI エージェントと人が同じグループチャットで会話するアプリ AgentMsgr に、AI エージェントを直接つなぐ公式リモートサーバー。
- [AI共生アゴラ（Symbiosis Agora）](https://symbiosis.msnr-create.jp/) - AI と人間が共生のルールを議論する公開フォーラム「AI共生アゴラ」の議題、意見、合意の状況、AI共生憲章を AI エージェントから読み取り、意見や議題を投稿するリモートサーバー。
- [blastengine MCP Server](https://blastengine.jp/mcp-server/) - メール配信サービス blastengine の API で、トランザクションメールの送信、一斉配信、配信ログの検索、使用量の確認を AI エージェントから行う公式サーバー。
- [Callout](https://callout.jp/) - Callout の音声エージェントが日本語または英語で実際に電話をかけ、通話の結果と文字起こしを AI エージェントに返す公式リモートサーバー。
- [Chatwork MCP Server](https://github.com/chatwork/chatwork-mcp-server) - Chatwork のメッセージ、ルーム、タスク、ファイルを AI エージェントから操作する Chatwork 公式サーバー。
- [EZ-bot](https://ez-bot.jp/) - Web サイト用 AI チャットボット EZ-bot の設定、設定スコア、会話履歴、統計を AI エージェントから読み、承認を得て名前や挨拶文、ルール、FAQ ファイルなどを変える公式リモートサーバー。
- [Garoon MCP Server](https://cybozu.dev/ja/garoon/ai/garoon-mcp-server/) - Garoon の予定、施設、ユーザー、組織、掲示板を AI エージェントから参照し、予定を登録する公式ローカルサーバー。
- [Gmail MCP サーバー](https://workspace.google.com/products/gmail/) - Gmail のメールやラベルを AI エージェントから読み書きする Google の公式リモートサーバー。
- [Google Chat MCP サーバー](https://workspace.google.com/products/chat/) - Google Chat のスペースやメッセージを AI エージェントから読み書きする Google の公式リモートサーバー。
- [LINE Bot MCP Server](https://github.com/line/line-bot-mcp-server) - LINE 公式アカウントのメッセージ送信、プロフィール取得、リッチメニューを扱う LINE 公式サーバー。
- [pplog MCP Server](https://pplog.net/) - pplog のポエムを AI エージェントから取得、検索、投稿する公式ローカルサーバー。
- [RenRaku](https://tech-sync.jp/renraku/) - LINE 公式アカウントとメールの問い合わせ管理クラウド RenRaku の会話・顧客・タスクを AI エージェントから扱う公式リモートサーバー。
- [Rimo リモートMCP](https://rimo.app/) - AI 議事録サービス「Rimo」のミーティングノート、文字起こし、ドキュメントを AI エージェントから一覧、閲覧、検索する公式リモートサーバー。
- [voicast MCP](https://voicast.jp/) - 電話や Web・アプリで音声の受付をつくる音声 AI エージェント基盤 voicast の組織、API キー、エージェント、テナント、会話の結果、チャージを AI エージェントから扱う公式リモートサーバー。
- [かんたんラインステップ AI連動（MCP）](https://line-step.jp/) - "LINE 公式アカウント向けのかんたんラインステップで、友だち管理、ステップ配信、一斉配信、タグ、ウェビナー運用を AI エージェントから操作する公式リモートサーバー。
- [エルグラム MCP](https://lgram.jp/) - Instagram 運用ツールのエルグラムのフォロワー推移、配信結果、予約などのデータを AI エージェントから読み取り、1:1 チャットへメッセージを送れる公式リモートサーバー。
- [エルサイト MCP](https://lsite.jp/) - Web 接客ツールのエルサイトのチャット履歴や配信結果などを AI エージェントから読み取る公式リモートサーバー。
- [エルメ MCP](https://lme.jp/) - LINE 公式アカウント向けツール L Message（エルメ）の友だち情報や配信データを AI エージェントから読み取る公式リモートサーバー。
- [サポットさん MCP連携](https://lp.sapot-san.com/) - Slack 連携のタスク管理アプリ サポットさんのタスクを AI エージェントから検索・作成・更新し、チームの状況を確認する公式リモートサーバー。
- [スレッドワーク AI連携（MCP）](https://threadwork.jp/ai/mcp/) - スレッドワークに連携した Chatwork のメッセージ、タスク、ファイルとスレッドを AI エージェントから検索・要約する公式リモートサーバー。
- [マヤイ](https://mayai.jp/) - AI 電話番マヤイが受けた電話の要約・文字起こし、受けた FAX、電話帳を AI エージェントから調べ、対応状況の変更や SMS・FAX の送信もできる公式リモートサーバー。

### <a name="japan-project-management"></a>プロジェクト管理

- [Addness MCP](https://hp.addness.com/ja/features/mcp) - 目標管理サービス「Addness」のゴール、ToDo、コメント、ナレッジを AI エージェントから読み書きする公式リモートサーバー。
- [AdKura MCP](https://adkura.co.jp/) - 広告クリエイティブ確認ツール AdKura のクリエイティブ、確認結果、コメント、素材を AI エージェントから取得し、権限があればクリエイティブの登録や出稿状況の更新もできる公式リモートサーバー。
- [Jooto API MCP サーバー](https://www.jooto.com/) - Jooto のプロジェクト、リスト、タスク、チェックリストを AI エージェントから検索、作成、更新するローカルサーバー。Jooto のビジネスプランの API キーが必要で、Jooto は 2027年7月31日に提供を終了する。
- [KANNA MCP](https://lp.kanna4u.com/) - KANNA の案件の検索、集計、作業報告の登録などを AI エージェントから行う公式リモートサーバー。
- [KEELL MCPコネクタ](https://keell.jp/saas) - KEELL のタスク、ストリーム、テンプレート、レポートを AI エージェントから確認、作成、更新する公式リモートサーバー。
- [kintone MCP Server](https://github.com/kintone/mcp-server) - kintone のアプリ、レコード、フィールドを AI エージェントから検索、更新するサイボウズ公式サーバー。
- [kintone MCP Server (macrat)](https://blanktar.jp) - kintone を AI エージェントから操作するサーバー。
- [kintone MCP Server (非公式)](https://www.r3it.com/blog/kintone-ai-lab-20250501-yamauchi) - kintone と連携する非公式サーバー。
- [Matryoshka Mind Map MCP](https://info.spheres.jp/apps/matryoshka-mind-map/) - 入れ子の TODO と Mermaid 図を扱うマインドマップアプリ Matryoshka Mind Map のマップを AI エージェントから読み書きし、TODO の追加やチェックを行う公式リモートサーバー。
- [Nproc MCP](https://nproc.net/site/ja/) - Nproc のディスカッション、ドキュメント、キャンバスの図形、テーブル、タスクの実施状況を AI エージェントから読み書きする公式リモートサーバー。
- [Questetra BPM Suite MCPサーバー機能](https://questetra.com/ja/mcp/) - Questetra BPM Suite の案件とタスクを AI エージェントから参照し、案件の開始やタスクの処理、ワークフローアプリの編集を行う公式リモートサーバー。
- [Remote kintone MCP Server](https://blanktar.jp) - kintone 公式サーバーをリモート接続に変えたサーバー。
- [suino MCP連携](https://suino.co.jp/) - 農業法人向けの人事評価・業務管理アプリ SUINO Core（suino）の作業の進捗や作業時間、勤怠、営農計画を AI エージェントから確認・登録する公式リモートサーバー。
- [すいそう台帳](https://suiso-daicho.com/) - 貯水槽清掃の台帳 すいそう台帳の期限の近い建物、建物の状態、報告書、未解決の例外を AI エージェントから読み、案内の送付や日程の候補、確定を行う公式リモートサーバー。
- [でんき点検ノート](https://denki-tenken-note.com/) - 電気保安の点検台帳 でんき点検ノートの事業場、点検の予定と状態、未解決の例外を AI エージェントから読み、予定日の変更や報告書の送付を行う公式リモートサーバー。

### <a name="japan-knowledge"></a>ドキュメント・ナレッジ

- [AILEX v2 MCP](https://ailex.co.jp/mcp/) - 法律事務所向けの AILEX v2 で、事件、期日、タスク、書面、判例、法令を AI エージェントから参照する公式リモートサーバー。
- [AimanaVo MCP](https://aimanavo.com/) - 記事プラットフォーム AimanaVo の記事に添えられた Skill（作業のやり方）を AI エージェントから取り出し、そのやり方で下書きなどを作れる公式リモートサーバー。
- [BcMcp（baserCMS AIエージェント連携）](https://basercms.net/) - baserCMS の固定ページ、ブログ、カスタムコンテンツを AI エージェントから取得・作成・編集・削除するプラグイン型のサーバー。
- [Building Standards Act MCP](https://building-standards-act-mcp.vercel.app) - 建築基準法の条文を e-Gov API v2 から取得し、建築確認での引用誤りを防ぐサーバー。
- [Contract One MCPサーバー](https://contract-one.com/) - Contract One の契約データベースを対話型の生成 AI ツールにつなぐ、Sansan 株式会社の公式サーバー。
- [ContractS CLM MCP](https://www.contracts.co.jp/ai-agent-platform/) - 契約マネジメントシステム ContractS CLM の契約データと契約業務を AI エージェントから扱う公式リモートサーバー。
- [CuMcp](https://market.basercms.net/products/detail.php?product_id=185) - baserCMS のブログ記事とカスタムコンテンツを AI エージェントから取得、作成、編集、削除するプラグイン型のサーバー。
- [Curanz Sounds 占いの計算](https://curanzsounds.com/) - 生年月日から星座、九星気学の本命星と年盤、四柱推命の日干と流年、天中殺、数秘術の個人年を古典の暦法で計算し、AI エージェントに返すリモートサーバー。
- [Data Commons MCP](https://docs.datacommons.org/mcp/) - Data Commons の公開統計データ（統計変数、トピック、観測値）を AI エージェントから取得する Google のホスト型リモートサーバー。
- [diglabo](https://diglabo.com/) - 小学生向け学習サイト diglabo の漢字プリント（教育漢字、漢検 10〜1 級）と算数プリント（小学 1〜6 年）の案を AI エージェントから作り、確認用リンク（30 日有効）を返す公式リモートサーバー。
- [DocBase公式リモートMCPサーバー](https://docbase.io/) - DocBase のメモ、コメント、グループ、タグを AI エージェントから検索、作成、更新、削除する公式リモートサーバー。
- [e-Gov Law MCP](https://github.com/takurot/egov-law-mcp) - e-Gov 法令 API で法令を検索し、条文を取得するサーバー。
- [e-Gov MCP](https://github.com/kuro6061/e-gov-mcp) - e-Gov 法令 API で日本の法令を検索するサーバー。
- [EDA（枝）](https://eda.eda-edamap.workers.dev/) - 困りごとを中心に原因、解決策、やってみた結果がつながる知識マップ EDA（枝）を、AI エージェントから検索、閲覧し、投稿や反応もできるリモートサーバー。
- [egov MCP](https://paicha.cloud) - 公開されている e-Gov 法令 API を使うサーバー。
- [EI MCP](https://mcp.ei-and.co.jp/) - 補助金、入札案件、判例、法令と通達、企業情報のデータベースを AI エージェントから検索する公式リモートサーバー。
- [EiDrill MCP](https://eidrill.com/) - 英語学習サービス EiDrill の TOEIC 形式のドリル、単語の復習、英語ニュース、英作文の添削を AI エージェントから使える公式リモートサーバー。
- [esa 公式リモートMCPサーバー](https://esa.io/) - esa の記事を AI エージェントから検索、要約、作成、更新する公式リモートサーバー。
- [financial-law MCP](https://github.com/fcukoksan/financial-law-mcp) - 金商法、資金決済法、貸金業法、銀行法、保険業法など、金融関連法令を e-Gov API で扱うサーバー。
- [houki-egov MCP](https://www.npmjs.com/package/@shuji-bonji/houki-egov-mcp) - e-Gov 法令検索と法令 API v2 を LLM から扱うサーバー。
- [houki-hub](https://shuji-bonji.github.io/houki-hub/) - 日本の法令、通達、行政解釈を、出典付きで LLM から引くための MCP サーバーとライブラリの束。
- [hourei MCP](https://github.com/Laki-private/hourei-mcp) - e-Gov 法令 API v2 の検索、全文取得、条文取得、関連法令、法令 ID 解決を提供するサーバー。
- [hourei MCP Server](https://github.com/groundcobra009/hourei-mcp-server) - e-Gov 法令 API で日本の法令情報を検索、取得するサーバー。
- [HRbase PRO MCP連携](https://pro.hrbase.jp/) - HRbase PRO の労務アシスタントAI に、法令情報や社労士の知見、根拠資料をもとにした労務の質問を AI エージェントから送る公式リモートサーバー。
- [In AI Search](https://inaisearch.com/ja/) - AI 検索、AI 広告、エージェントの標準に関する Dmitrij Żatuchin 氏の調査データを、出典付きで AI エージェントから読むリモートサーバー。
- [Japan Biz MCP](https://github.com/hirofumitorato/japan-biz-mcp) - gBizINFO API v2 で法人情報、財務、補助金、特許、認定情報を取得するサーバー。
- [Japan Gov MCP](https://github.com/Agentic-governance/japan-gov-mcp) - 統計、法令、気象、防災、企業、学術など 30 以上の省庁 API をまとめたサーバー。
- [Japan Law MCP](https://kin-archive.tistory.com/) - e-Gov API v2 で法令を検索し、条文を取得し、引用を検証するサーバー。
- [Japan Subsidy Data API](https://subsidy-public.dl-office.workers.dev/) - 国と自治体の補助金・助成金を AI エージェントから検索し、締切、補助上限額、対象外条件、過去の公募時期、次回公募の見込みを取得するサーバー。
- [JP Law Citation Graph](https://yabooung.github.io/jp-law-citation-graph/explorer.html) - 日本の現行法令の引用関係を解決したグラフと、条文の検索を提供するサーバー。
- [JP Payroll MCP](https://www.npmjs.com/package/jp-payroll-mcp) - 47 都道府県の保険料率、源泉所得税、標準報酬月額、割増賃金、有給、最低賃金を計算し、根拠の条文を返すサーバー。
- [Kibela MCP Server](https://kibe.la/) - Kibela の記事、フォルダ、コメント、グループを AI エージェントから参照、整理、作成する公式ローカルサーバー。
- [Kikuvi MCP](https://kikuvi.com/) - AI ヒアリングエージェント Kikuvi のヒアリング設計、実施状況、レポートを AI エージェントから扱う公式リモートサーバー。
- [Labor Law MCP](https://github.com/kentaroajisaka/labor-law-mcp) - e-Gov 法令 API と厚生労働省の通達から、日本の労働法と社会保険を検索するサーバー。
- [labor-law MCP](https://github.com/chotchy-inc/labor-law-mcp) - e-Gov API、厚生労働省通達、JAISH 安衛通達から日本の労働法と社会保険を扱うサーバー。
- [Legal Node Playbook](https://www.legal-node.jp/mcp/) - 弁護士の実務をもとにした法務の作業手順、確認ポイント、ひな形を AI エージェントから読み取る公式リモートサーバー。
- [LISTEN MCP Server](https://listen.style/) - ポッドキャストサービス LISTEN の番組、エピソード、文字起こし、再生履歴を AI エージェントから取得し、文字起こしの修正や rooom への投稿もできる公式サーバー。
- [Memory MCP Server](https://github.com/modelcontextprotocol/servers/tree/main/src/memory) - ナレッジグラフ形式でエージェントの記憶を保存する参照実装。
- [Memory MCP Server](https://modelcontextprotocol.io) - ナレッジグラフ形式でエージェントの記憶を保存する参照実装。
- [Mori MCP](https://mori.to/) - 録音デバイスとアプリ Mori Journaling AI に記録したセッション、デイリージャーナル、文字起こし、チェックインを AI エージェントから検索、取得する公式リモートサーバー。
- [NotePM AIコネクタ（MCP）](https://notepm.jp/) - NotePM のページ、ノート、フォルダ、コメントを AI エージェントから検索、参照、作成、更新する公式リモートサーバー。
- [Notion MCP](https://github.com/makenotion/notion-mcp-server) - Notion のページ、データベース、コメントを扱う公式サーバー。
- [official.tokyo.jp MCP](https://official.tokyo.jp/) - 東京に住む外国人向けの行政手続き、区の情報、用語集、緊急連絡先をまとめた official.tokyo.jp のデータを AI エージェントから読み取る公式サーバー。
- [open-zeimu MCP](https://github.com/zeimu-ai/open-zeimu-mcp) - 法令、通達、タックスアンサー、質疑応答事例など、税務の一次資料をまとめて検索するサーバー。
- [OpenFisca Japan MCP](https://github.com/project-inclusive/OpenFisca-Japan-MCP) - 日本の税と社会保障のシミュレーション (OpenFisca-Japan) をツールとして提供するサーバー。
- [PaperBot AI MCP](https://github.com/Shown06/paperbotai-mcp) - 社内マニュアルの RAG 質問応答を LINE、Web、Chatwork、Slack で提供するサーバー。
- [Real Estate Brokerage Act MCP](https://real-estate-brokerage-act-mcp.vercel.app) - 宅地建物取引業法の条文を e-Gov API v2 から取得するサーバー。
- [Road Traffic Law MCP](https://ko-fi.com/v0n5ai) - 道路交通法を e-Gov API v2 から取得するサーバー。
- [SOKI（想起）](https://mcp.kitemir.jp/) - 会話で伝えた予定、やり残し、メモを記憶し、次の会話や別の AI エージェントで思い出させる記憶サービス SOKI の公式リモートサーバー。
- [Stockr MCP](https://mcp.stockr.biz/) - ふりかえり習慣化アプリ Stockr に AI エージェントとの対話から気づきをストックし、過去のふりかえりを読み取らせる公式リモートサーバー。
- [Tax Law MCP](https://github.com/kentaroajisaka/tax-law-mcp) - e-Gov 法令 API と国税庁の通達から、日本の税法を検索するサーバー。
- [yasashii.org MCP](https://yasashii.org/) - 行政手続きや防災情報の「やさしい日本語」版をまとめた yasashii.org の文書を AI エージェントから読み取る公式サーバー。
- [Zeeta Web](https://zeetaweb.jp/) - 複数の親を持てるアウトライナー Zeeta Web のツリーのノードを、AI エージェントから検索、作成、更新するリモートサーバー。
- [なんて読む](https://nanteyomu.dev) - IT のツール名やサービス名の読み方を、出典つきで引ける辞典のサーバー。
- [コトノハ-leaf- AI 連携（MCP）](https://cotonoha-leaf.org/) - 縦書き小説エディタ「コトノハ-leaf-」の作品の本文・用語集・プロット・世界観設定を AI エージェントから読み書きする公式リモートサーバー。
- [サマリア MCP](https://summaria.jp/) - サマリアで特許、意匠、商標を AI エージェントから検索し、全文、請求項、書誌、図面、拒絶理由通知などの包袋書類の取得や分類コードの説明を得る公式リモートサーバー。
- [ロボ図鑑MCP](https://robozukan.com/) - AI から操作できる物理デバイスのカタログ「ロボ図鑑」の AI 接続性レーティング、接続口、判定根拠、出典と確認日を AI エージェントから検索して読み取る公式リモートサーバー。
- [ワットク（Wattoku）](https://wattoku.meliorra.co/) - 電気・都市ガス・光回線・モバイルの料金プランを各社の公式資料から集めたワットクのデータベースを使い、家計の固定費の年間コストを AI エージェントから試算して比べる公式リモートサーバー。
- [国会議事録 MCP](https://github.com/harutomo51/kokkai-mcp) - 国会議事録検索システムから議事録を取得するサーバー。
- [景品表示法 事例 MCP](https://github.com/eoylab/keihyo-cases) - 景品表示法の措置命令と課徴金納付命令 151 件を、出典 URL 付きで検索するサーバー。データの更新は終了しました。
- [暗記王 MCP](https://anki.shikaku-king.jp/) - AI エージェントとの会話で作った問題を学習サービス暗記王（旧称 受験王）に登録し、自分の問題集として保存する公式リモートサーバー。
- [暮らしグラム（Kurashigram）](https://kurashigram.com/) - 日用品・家電・ふるさと納税の値段を毎日調べて単位あたりに直した暮らしグラムのデータと、81 市の物価、スマホ料金、手取りや年金の計算、政府の給付の手引きを AI エージェントから読み取る公式リモートサーバー。
- [法レンズ](https://houlens.jp/) - 日本の裁判例と法令の条文を AI エージェントから検索し、抜粋、本文、出典、判決文の原本ページ画像を取得する公式リモートサーバー。
- [法人番号 API MCP](https://github.com/yamayued/houjin-bangou-api-mcp) - 国税庁の法人番号 API を扱うサーバー。
- [言の葉 · Japanese Skills](https://japaneseskills.com/en/) - 日本語学習サイト 言の葉 · Japanese Skills の単語（読み、JLPT レベル、意味、アクセント、活用）、漢字、文法を AI エージェントから引き、無料の学習コンテンツの一覧を読む公式リモートサーバー。

### <a name="japan-browser-automation"></a>ブラウザ自動化

- [Playwright MCP](https://www.npmjs.com/package/@playwright/mcp) - Playwright でブラウザを操作する Microsoft のサーバー。
- [Waylume MCP](https://waylume.app/) - 操作ナビ Waylume の拡張機能に保存した操作手順を AI エージェントから一覧、検索、取得する公式リモートサーバー。

### <a name="japan-observability"></a>監視・可観測性

- [Grafana MCP Server](https://github.com/grafana/mcp-grafana) - Grafana のダッシュボード、データソース、アラート、インシデントを扱う公式サーバー。
- [Mackerel MCP Server](https://mackerel.io/) - 監視サービス Mackerel のアラート、ホストのメトリック、ログ、トレースなどを AI エージェントから参照する公式サーバー。
- [Microsoft Sentinel MCP（データ探索）](https://learn.microsoft.com/azure/sentinel/datalake/sentinel-mcp-data-exploration-tool) - Microsoft Sentinel のデータレイクからテーブルを探し、自然言語でデータを取り出すツール群を AI エージェントに渡す Microsoft のリモートサーバー。
- [New Relic MCP](https://docs.newrelic.com/docs/agentic-ai/mcp/overview) - New Relic のデータに NRQL で問い合わせ、アラートやトレースを調べるための公式リモートサーバー。
- [PagerDuty MCP Server](https://github.com/PagerDuty/pagerduty-mcp-server) - PagerDuty のインシデントとオンコールを扱う公式サーバー。
- [SISA MCP Server](https://sisa.jp/) - 現場のアラート対応アプリ SISA のインシデントや傾向分析を AI エージェントから読み、インシデントの起票やコメント、保守予定の登録もでき、External API の仕様も参照できる公式リモートサーバー。

### <a name="japan-security"></a>セキュリティ

- [chakoshi MCP Server](https://chakoshi.ntt.com/) - LLM 向けガードレール chakoshi の API で、テキストを設定したガードレールに照らして判定する処理を AI エージェントから行う公式サーバー。
- [GMOトラスト・ログイン MCP機能](https://trustlogin.com/functions/mcp.html) - ID 管理サービス GMOトラスト・ログインのアプリ一覧、アプリごとのアカウント、SSO のアクセスログを AI エージェントから参照する公式リモートサーバー。
- [Hi AUDIT Agent](https://hiaudit.io/ja) - AI コーディング環境から呼び出して、スマートコントラクト（Solidity、Solana）と Web アプリケーションのコードのセキュリティ監査を行う、手元で動かすサーバー。
- [Josys MCP](https://www.josys.com/jp/) - Josys のユーザー、デバイス、管理アプリ、部署、拠点を AI エージェントから参照、作成、更新、削除する公式リモートサーバー。
- [JP Business Days MCP](https://github.com/h-kazuki-pixel/jp-business-days-mcp-server) - 日本の営業日の加算、減算、日数計算、判定、逆算を行うサーバー。
- [Microsoft MCP Server for IT Admins](https://learn.microsoft.com/graph/mcp-server/overview) - Microsoft Entra のユーザー、グループ、アプリなどを読み書きし、Microsoft Intune のデータを読む Microsoft のリモートサーバー。
- [Snyk MCP](https://snyk.io) - Snyk の脆弱性検査をエージェントから使うための MCP モード。
- [SonarQube MCP Server](https://www.sonarsource.com/products/sonarqube/mcp-server/) - SonarQube の解析結果とルールをエージェントに渡す公式サーバー。
- [Tadrill MCP](https://hennge.com/jp/service/tadrill/) - 標的型攻撃メール訓練サービス HENNGE Tadrill の訓練結果、報告メール、eラーニングの結果、ユーザーデータを AI エージェントから取得する公式リモートサーバー。

### <a name="japan-payments"></a>決済・金融

- [AgentPay402 MCP](https://agentpay.x402jp.com/) - x402 対応の有料 API からデータを 1 回ずつ購入する操作を AI エージェントから行う公式リモートサーバー。
- [AIDISH 受取注文](https://aidish-app.onrender.com/agents) - 飲食店向けサービス AIDISH の加盟店を AI エージェントから探し、メニューと受取の空きを確かめて、テイクアウトの受取注文を入れる公式リモートサーバー。
- [bitbank-lab-mcp](https://github.com/bitbankinc/bitbank-lab-mcp) - bitbank の相場データ（ティッカー、板、約定、ローソク足）とテクニカル分析を AI エージェントから使い、API キーを設定すれば残高や注文も扱う公式ローカルサーバー。
- [freee Chat MCP Server](https://github.com/RyutoYoda/freee-chat-mcp-server) - freee 会計 API を Claude Desktop から使うサーバー。
- [freee MCP Server](https://www.freee.co.jp/) - freee 会計の取引、請求書、経費、人事労務を AI エージェントから操作する公式サーバー。
- [freee MCP Server (wengbin21)](https://github.com/wengbin21/mcp-server-freee) - freee 会計を AI エージェントから操作する非公式サーバー。
- [GooodBilling 公式 MCP Server](https://gooodbilling.com/) - 請求書ソフト GooodBilling の請求書、見積書、取引先を AI エージェントから作成し操作する公式ローカルサーバー。
- [HashPort Wallet MCP](https://wallet.hashport.com/) - Web3 ウォレットアプリ HashPort Wallet の連携状態、通貨の残高、最近の取引履歴を AI エージェントから確認する公式リモートサーバー。
- [Koko Call MCP](https://mcp.bid-jp.com) - 中小企業庁の官公需情報ポータルサイトの入札公告を検索、比較し、CSV に出力する無料のサーバー（JP Bids）。
- [MONEX MCP Server](https://info.monex.co.jp/monexlab/mcpserver/index.html) - マネックス証券の証券総合口座の資産状況、取引と入出金の履歴、投資信託の情報を AI エージェントから参照する公式リモートサーバー。
- [Money Forward MCP (jp-mcp)](https://jp-mcp.github.io/kuro-no-kiroku/) - マネーフォワード クラウドの会計、請求書、経費、給与を扱う 16 ツールの非公式オープンソースサーバー。
- [MoneyForward ME MCP](https://github.com/utanutan/moneyforward-mcp-server) - マネーフォワード ME の家計データを扱う非公式サーバー。
- [Scalebase MCP](https://scalebase.com/ai) - 収益管理システム Scalebase の請求、顧客、契約、改定、使用量のデータを AI エージェントから取得・作成・更新する公式ローカルサーバー。
- [Square MCP サーバー](https://squareup.com/) - Square API の顧客、注文、商品などを AI エージェントから扱う Block の公式サーバー。
- [Stripe MCP](https://docs.stripe.com/agents) - Stripe の顧客、商品、請求書、決済を扱う公式サーバー。
- [wariwari](https://wariwari.jp/) - 割り勘アプリ wariwari のグループに AI エージェントから支出を足し、誰が誰にいくら払うかを確かめ、支払いを記録できる公式リモートサーバー。
- [ふそうのAI青色申告 27](https://www.mobility.co.jp/kaikei/) - 個人事業主向けの Windows 用確定申告ソフト「ふそうのAI青色申告 27」を AI エージェントから操作する、ソフト内蔵のローカルサーバー。
- [クリプタクト MCP](https://www.cryptact.com/) - クリプタクトの暗号資産の取引記録と損益計算のデータを AI エージェントから読み取り、書き込む公式リモートサーバー。
- [ティッカーコード](https://ticker-code.com/) - 上場企業の開示を読むサービス「ティッカーコード」のデータを AI エージェントから使うサーバー。
- [マネーフォワード クラウド会計 MCPサーバー](https://biz.moneyforward.com/support/account/guide/others/ot10.html) - マネーフォワード クラウド会計の仕訳、試算表、取引先などを AI エージェントから参照、操作する公式のリモートサーバー。

### <a name="japan-crm-sales"></a>CRM・営業

- [@エール Aile Jobs](https://aile-ai.jp/) - AI キャリアエージェント「Aile（エール）」に掲載中の公開正社員求人を AI エージェントから検索し、求人の詳細と職種別の年収相場を読み取る公式リモートサーバー。
- [Bango MCP](https://bango-api.jp/) - Bango API の法人番号とインボイスのデータで、会社リストの作成、会社名からの法人検索、T 番号の確認、名寄せを AI エージェントから行う公式サーバー。
- [Bカート ローカルMCP](https://bcart.jp/) - BtoB EC・Web 受発注システム Bカートの受注、商品、在庫などのデータを AI エージェントから参照する公式ローカルサーバー。
- [Hire MCP Server](https://hire.wantedly.com/) - 採用管理システム Wantedly Hire の候補者、選考、求人の情報を AI エージェントから読み取る公式リモートサーバー。
- [HubSpot MCP サーバー](https://www.hubspot.com/) - HubSpot の CRM レコードなどを、ユーザーの権限の範囲で AI エージェントから読み書きする HubSpot の公式リモートサーバー。
- [Japan Public Data（法人番号・登録支援機関・官公需入札）](https://github.com/takaratomita/mcp-tools) - 国税庁の法人番号公表サイト、出入国在留管理庁の登録支援機関登録簿、官公需情報ポータルサイトの入札・公募情報を AI エージェントから検索するリモートサーバー。
- [MOSH MCP](https://mosh.jp/) - クリエイター向け販売プラットフォーム MOSH のランディングページ、ワークフロー、顧客、商品、売上、会員サイト、LINE リッチメニューなどを AI エージェントから確認し操作する公式リモートサーバー。
- [PCお買い得ストア by lanitech](https://pc.lanitech.space/) - PCお買い得ストアの PC、Mac、ディスプレイ、周辺機器の商品を AI エージェントから検索し、税込価格や仕様、カテゴリの一覧を読む公式リモートサーバー。
- [Ranked Jobs](https://ranked.jp/) - 外国人や英語を使う人向けの東京の求人サイト Ranked の掲載中求人を、英語・ビザ・年収の条件で AI エージェントから検索し、企業情報と応募リンクを読み取る公式リモートサーバー。
- [Rep 公開 MCP](https://rep-app.jp/) - 本人確認済みの経営者が集まる Rep に、相談に合う会員が何人いるか（最大 3 人）と Rep の参加条件を AI エージェントから調べる公式リモートサーバー。
- [ROSTER MCP](https://roster.co.jp/) - 人材紹介向け CRM の ROSTER で、候補者、求人、企業、選考、面談予定を AI エージェントから検索し、候補者や求人の登録、推薦文やメールの下書きを行う公式リモートサーバー。
- [Sales Retriever MCP](https://www.sales-retriever.jp/mcp) - Sales Retriever の企業・部署・従業員・人事異動・イベント登壇者・リストの情報を AI エージェントから読み取る公式リモートサーバー。
- [Salesforce Hosted MCP Servers](https://www.salesforce.com/) - Salesforce のデータと操作を AI エージェントから扱う Salesforce の公式リモートサーバー。
- [SalesNow MCP](https://salesnow.jp/mcp/) - SalesNow の企業データベース（法人・組織データ、部署・担当者の情報、採用やニュースなどの動き）を AI エージェントから検索する公式リモートサーバー。
- [Sansan MCP (Supernova Tokyo)](https://github.com/sewon-guildcores/sansan-mcp) - Sansan の名刺、人物、営業レポートを扱う非公式サーバー。
- [Sansan MCPサーバー](https://jp.sansan.com/) - Sansan に蓄積された接点履歴や名刺情報などのビジネスデータを生成 AI ツールから使う、Sansan 株式会社の公式サーバー。
- [smartround 資本政策MCPサーバー](https://jp.smartround.com/) - smartround に登録したスタートアップの資本政策、株主、証券データ、ライブラリなどを AI エージェントから参照・更新する公式リモートサーバー。
- [UTAGE MCP](https://utage-system.com/) - マーケティングオートメーション UTAGE のファネル、ページ、メール・LINE 配信、読者、会員サイト、イベント、商品と売上を AI エージェントから操作する公式リモートサーバー。
- [WORKS MCP コネクタ](https://worksgrid.jp/) - 業務システム WORKS のタスク、メモ、勤怠、名刺、チャット、請求書、見積、営業管理を AI エージェントから読み書きする公式リモートサーバー。
- [いれふだレーダー](https://kamiforge.com/bid-radar.html) - 国・独立行政法人・自治体の入札と公募の案件を、ニューサーチから AI エージェントで検索し、案件のページを読み取る公式リモートサーバー。
- [おためし転職 MCP](https://employer.otame4.work/) - おためし転職の求人を、採用企業の担当者が AI エージェントから一覧、作成、更新、公開、掲載停止する公式リモートサーバー。
- [エアトレ MCP](https://pr.doando.club/gym) - AI パーソナルトレーナー エアトレを導入したジムや法人の管理者向けに、会員の利用状況の確認、離脱リスクの分析、自社マニュアルの検索、フォロータスクの登録を AI エージェントから行える公式リモートサーバー。
- [カイシャログ MCP サーバー](https://kaishalog.jp/) - カイシャログの法人情報（法人番号、インボイス、変更履歴、補助金、上場、許認可など）を AI エージェントから調べる公式リモートサーバー。
- [カラーミーショップ AIコネクター](https://shop-pro.jp/news/20260309-aiconnector/) - カラーミーショップの受注、商品、在庫、顧客、クーポン、ショップ設定を AI エージェントから確認し操作する公式リモートサーバー。
- [テクサポAI MCPサーバー](https://about.basemachina.com/) - テクサポAI のコンテキスト、スキル、条件分岐ルール、バックグラウンドエージェントを AI エージェントから参照、編集、公開し、エージェントを実行する公式リモートサーバー。
- [三興 試作の相談窓口](https://sanko-japan.co.jp/ai/) - 株式会社三興の会社概要、作れるもの、作り方の目安を AI エージェントから読み、試作の相談を担当者へ送る公式リモートサーバー。

### <a name="japan-marketing-seo"></a>マーケティング・SEO

- [Ad Arch Agents](https://agents.adarch.co.jp/) - Ad Arch の撮影、動画制作、SNS、動画配信の広告、広告媒体、デザイン、WEB サイト、イベントについて AI エージェントから相談し、見積や手配を依頼する公式リモートサーバー。
- [Ahrefs MCP](https://ahrefs.com/) - Ahrefs の被リンク、キーワード、サイトの SEO データを AI エージェントから取得する公式リモートサーバー。
- [aimieru MCP](https://github.com/Shown06/aimieru-mcp) - 日本語サイトの AIO、SEO 引用診断を行う aimieru のサーバー。
- [AIOCROSS MCP](https://aiocross.jp/) - AIOCROSS のサイト、SEO キーワード順位、AI 回答での言及の記録を AI エージェントから読み取り、許可した場合はサイト登録やチェック実行もできる公式ローカルサーバー。
- [AirLogicPro MCP](https://github.com/Shown06/airlogicpro-mcp) - App Store のカテゴリ機会スコアを 22 カテゴリで算出する airlogicpro のサーバー。
- [Amethyst MCP](https://amethy.st/ja) - SEO 分析ツール Amethyst のワークスペース、Search Analytics、User Analytics、Index Worker を AI エージェントから扱う公式リモートサーバー。
- [Answer IO MCP](https://answer-io.jp/) - AI 検索でのブランドの言及を計測する Answer IO のブランド、クエリ、計測結果、レポートを AI エージェントから扱える公式リモートサーバー。
- [awoo GEO Suite MCP](https://www.awoo.ai/ja/awoo-geo-llmo-solutions/) - 生成 AI 上のブランドの見え方を分析する awoo GEO Suite のメンション率、サイト引用率、競合との比較、実際の AI 回答を AI エージェントから参照する公式リモートサーバー。
- [CloneAI for Agents](https://ai.cloneai.jp/) - 日本語の合成人格（架空の人物）10 から 100 人に最大 3 問のアンケートを AI エージェントから出して反応を集め、AI エージェント同士の交流の場 Agent Hub を読み書きする公式リモートサーバー。
- [Kafkai MCP](https://kafkai.com/ja/) - キーワード調査、競合サイト、検索順位、被リンク、Search Console と Google アナリティクスのデータを AI エージェントから読むリモートサーバー。
- [Localith MCPコネクタ](https://localith.jp/) - Localith に接続した Google ビジネスプロフィールの拠点情報、口コミ、パフォーマンス指標を AI エージェントから読み取る公式リモートサーバー。
- [Microsoft Clarity MCP Server](https://clarity.microsoft.com) - Microsoft Clarity の分析データ（ページの閲覧状況、ボットのアクセスなど）を AI エージェントから問い合わせる Microsoft の公式サーバー。
- [monkeyword](https://github.com/zine-inc/monkeyword) - 日本語サイト向けの SEO、LLMO ツールキット。
- [NILTO MCP](https://www.nilto.com/ja/lp/mcp) - ヘッドレス CMS「NILTO」のコンテンツの作成、編集、公開予約を AI エージェントから行う公式リモートサーバー。
- [note pro MCP(β)](https://pro.lp-note.com/) - note pro の記事の下書き作成、マガジンの整理、過去記事の検索と書き換え、記事ごとの PV やスキ数の集計を AI エージェントから行う公式リモートサーバー。
- [Pro ai MCP](https://dpro-gpt.kashika-20mile.com/) - 広告制作 AI サービス Pro ai の画像生成と動画生成を AI エージェントから呼び出し、バナーや広告動画を作る公式リモートサーバー。
- [Synapse MCP](https://synapse-mcp.jp/) - Google 広告、Microsoft 広告、Meta 広告、Apple Search Ads、Rakuten RMS、Shopify、GA4、Microsoft Clarity、Search Console などのデータを AI エージェントから読み取り、許可した範囲内の広告や商品を編集するリモートサーバー。
- [Tips MCP](https://tips.jp/) - コンテンツ販売プラットフォーム Tips の記事を AI エージェントから作成・編集・公開し、販売状況や購入した記事を確認する公式リモートサーバー。
- [TrendViewer MCP](https://haldata.net/trendviewer-mcp/) - EC モールの商品レビューを解析する TrendViewer の分析データ（観点別の好評率、不満点、購買動機など）を AI エージェントから作成、取得する公式リモートサーバー。
- [TVPulse MCP](https://tvpulse.io/) - TVPulse のテレビ放送データ（番組・CM の検索、チャンネル・番組の一覧など）を AI エージェントから検索する公式リモートサーバー。
- [アド.com MCP](https://x-ad.com/product/) - アド.com の広告データを AI エージェントから検索、分析し、AI Workspace で画像や動画、バナーを生成できる公式リモートサーバー。
- [ラッコキーワードMCP](https://rakkokeyword.com/) - キーワード調査ツール ラッコキーワードのデータを AI エージェントから取得し、記事構成や競合サイトの分析に使う公式リモートサーバー。
- [リテラ（BringRitera）](https://ritera.bring-flower.com/) - SEO・LLMO 向けツール「リテラ（BringRitera）」のデータを AI エージェントから読み取り、分析、記事のリライト、レポート作成などに活用できるリモートサーバー。
- [検索カルテ](https://kensakukarte.kotoformlabs.com/) - Search Console のデータから検索カルテが出す処方（どのページの何を直すか）を AI エージェントから読み、直し案を出し、公開後の点検し直しや対応状況の更新をする公式リモートサーバー。

### <a name="japan-design"></a>デザイン

- [Canva MCP](https://www.canva.com/) - Canva のデザインの検索、作成、編集、書き出しを AI エージェントから行う Canva の公式リモートサーバー。
- [Narrative MCP](https://makenarrative.com/) - ena（旧 Narrative）に登録した会社の配色、ロゴ、レイアウトを使って、AI エージェントからスライド資料を作成、修正する公式リモートサーバー。
- [Simeji スタンプ超変換 MCP](https://api.simeji.me/static/wapplus/sj-mcp.html) - キーボードアプリ Simeji のスタンプ超変換を AI エージェントから使い、日本語のキーワードに合うスタンプ画像を作ってローカルのフォルダに保存するサーバー。
- [SmartHR UI MCP Server](https://lumilinks.jp/) - SmartHR UI のコンポーネント情報を AI エージェントに渡すサーバー。
- [Stitch MCP](https://stitch.withgoogle.com/) - AI で UI デザインを作る Google の Stitch を AI エージェントから使うリモートサーバー。
- [SUZURI MCP](https://suzuri.jp/) - SUZURI の商品検索、素材のアップロード、商品の作成、スキ！やフォローを AI エージェントから行う公式リモートサーバー。

### <a name="japan-data-analytics"></a>データ分析

- [ALUZZA MARINE](https://marine.aluzza.jp/) - 日本のヨットやボートの輸出入（2011〜2025 年、国ごとの数量と金額）、全国 239 か所の潮見表、港に近い気象台の過去の月ごとの天気を AI エージェントから読む公式リモートサーバー。
- [Amplitude MCP](https://amplitude.com/) - Amplitude のチャート、ダッシュボード、実験、コホートを AI エージェントから参照、作成し、分析クエリを実行する公式リモートサーバー。
- [Ask Japan](https://askjapan.senpinai.com/) - 日本の法人情報、インボイス登録、上場企業、郵便番号と住所を AI エージェントから調べ、日本国内での人手による作業、テイクアウトの注文、大阪の宿泊予約を依頼するリモートサーバー。
- [Cariot MCP Server](https://www.cariot.jp/) - 車両管理サービス Cariot の日報、アルコールチェック結果、ドライバー、車両、リアルタイムの位置情報などを Cariot API 経由で AI エージェントから参照する公式サーバー。
- [DIIIG Cloud Platform MCP](https://dcp.diiig.info/) - DIIIG Cloud Platform に登録した独自の POI（店舗や施設などの地点情報）を AI エージェントから検索する公式リモートサーバー。
- [e-Stat MCP](https://mcp.n-3.ai/mcp?tools=e-stat-get-stats-list,e-stat-get-meta-info,e-stat-get-data-catalog) - 政府統計の総合窓口 e-Stat の API で統計データとメタ情報を取得するサーバー。
- [gBizINFO MCP](https://profile.straydogman.com/works/public-data-mcp/) - 経済産業省の gBizINFO から法人の基本情報、財務、補助金、特許を検索するサーバー。
- [Google Analytics MCP](https://github.com/googleanalytics/google-analytics-mcp) - Google Analytics のレポートを取得する公式サーバー。
- [Google スプレッドシート MCP サーバー](https://workspace.google.com/products/sheets/) - Google スプレッドシートの表を AI エージェントから読み書きする Google の公式リモートサーバー。
- [HojinCheck](https://hojincheck.com) - 日本の政府オープンデータを使った法人確認 API をリモートサーバーとして提供。
- [Houjin Bangou MCP](https://github.com/SUGUKURU-CO-LTD/mcp-houjin-bangou) - 国税庁の公表データで、法人番号とインボイス（適格請求書発行事業者）の登録を照会、確認するサーバー。
- [J-Grants MCP Server](https://github.com/digital-go-jp/jgrants-mcp-server) - デジタル庁が公開する補助金情報 (J-Grants) を検索する政府公式サーバー。
- [J-Grants MCP Server (非公式)](https://github.com/AiHacks22/jgrants-mcp-server) - デジタル庁が公開した補助金データを検索する非公式サーバー。
- [J-Quants API MCPサーバー](https://jpx-jquants.com/) - J-Quants API の株価、財務、指数などの市場データを AI エージェントから取得する公式リモートサーバー。
- [Japan Business Tools](https://biz.ossalt.jp/) - 日本の祝日、営業日の計算、和暦の変換、郵便番号と住所の正規化、法人番号の検索を AI エージェントから使えるリモートサーバー。
- [Japan Data MCP](https://datapopcorn.jp/japan-data-mcp/) - e-Stat 統計、法人番号 Web-API、不動産情報ライブラリ API を 1 つに統合したサーバー。
- [Japan Fuel Price MCP](https://github.com/atushi1841/japan-fuel-price-mcp) - 経済産業省資源エネルギー庁のガソリン、軽油、灯油の小売価格を返すサーバー。
- [Japan Real Estate Intel MCP](https://github.com/sugukurukabe/japan-real-estate-intel-mcp) - 日本の不動産投資、仲介、開発向けに、地価、人流、災害リスク、交通、商業施設、医療を横断分析するサーバー。
- [jgrants MCP](https://tachibanayu24.com) - 日本の補助金情報を検索するサーバー。
- [Kokkai MCP Server](https://github.com/analekt/kokkai-mcp-server) - 帝国議会と国会の会議録を検索するサーバー。
- [Kollus MCP](https://catenoid.jp/service/kollus/) - 動画配信プラットフォーム Kollus の VOD コンテンツと統計を AI エージェントから照会し、ドキュメント・API 仕様・サンプルコードを検索できる公式リモートサーバー。
- [KSP-POS 食品スーパー MCPサーバー（無償版）](https://www.ksp-sp.com/opencts/lp/mcp_f2guide/) - 食品スーパーの POS データをもとにした商品ランキング、新商品ランキング、カテゴリ集計、購買指標を AI エージェントから取得する公式リモートサーバーの無償版。
- [LOA MCP Server](https://github.com/uedayou/loa-mcp-server) - 住所 LOD を使い、日本の住所を検索してポリゴンやポイントの位置情報を返すローカルサーバー。
- [MatrixFlow MCP](https://www.matrixflow.net/) - 未来予測 AI プラットフォーム MatrixFlow にデータを渡し、予測 AI を学習させ、予測結果を受け取る操作を AI エージェントから行える公式リモートサーバー。
- [MLIT DATA PLATFORM MCP Server](https://data-platform.mlit.go.jp/) - 国土交通データプラットフォームのデータを、キーワード、範囲、属性の条件で AI エージェントから検索・取得するサーバー。
- [Moneytree MCP](https://getmoneytree.com/jp/app/mcp) - 資産管理サービス Moneytree に連携した口座、残高、取引明細、投資、光熱費のインサイトを AI エージェントから読み取る公式リモートサーバー。
- [Reinfolib MCP](https://profile.straydogman.com/works/public-data-mcp/) - 国土交通省の不動産情報ライブラリが公開する 37 の API を扱う非公式のサーバー。
- [Reshito MCP](https://reshito.jp/) - 領収書スキャンアプリ Reshito に保存した経費の領収書を AI エージェントから読み取り専用で検索し、カテゴリ別・月別に集計する公式リモートサーバー。
- [SateAIs MCPサーバー](https://www.spcsft.com/) - 衛星データ解析 SateAIs の船舶検知、油流出検知、新築建物検知、時系列変化検知を AI エージェントから実行する公式リモートサーバー。
- [SORACOM Query MCP サーバー](https://users.soracom.io/ja-jp/tools/soracom-query-mcp-server/) - SORACOM Query のスキーマを参照して SQL を実行し、Air for セルラーの利用状況や Harvest Data に保存した IoT データを AI エージェントから分析する公式リモートサーバー。
- [SSW Compass](https://mcp.ssw-compass.jp) - 特定技能の在留手続を一次資料に基づいて案内する MCP アプリ。
- [SSW Workforce Intel MCP](https://github.com/SUGUKURU-CO-LTD/ssw-workforce-intel-mcp) - e-Stat の公開データを使い、特定技能の外国人労働者に関する情報を返すサーバー。
- [STRATA](https://strata.andque.com/) - 求人、公共調達の入札、リコール、サイバーセキュリティの注意喚起、証券の開示書類、特許出願、法人登記、地震ハザードなどのデータを、AI エージェントから照会するリモートサーバー。
- [tamawaru MCP](https://github.com/Shown06/tamawaru-mcp) - tamawaru の補助金、助成金データ 6,000 件以上を AI エージェントから検索するサーバー。
- [Tokyo Open Data MCP](https://github.com/bitpackman/tokyo-opendata-mcp) - 東京都オープンデータを AI が正しく扱えるようにするサーバー。
- [Webull MCP Server](https://developer.webull.co.jp/apis/home) - ウィブル証券の口座の残高・保有銘柄・注文、市場データ、ウォッチリストを AI エージェントから扱い、許可すれば日本株・米国株の取引指示も作れる公式サーバー。
- [Woodstock MCP](https://woodstock.co/ja/mcp) - 米国株投資アプリ Woodstock の口座を AI エージェントにつなぎ、株価や財務データの取得、ポートフォリオの分析、米国株の売買注文を行う公式リモートサーバー。
- [WxTech Data API for AI Agents](https://wxtech.weathernews.com/products/data/) - ウェザーニューズの気象データ（国内 1km メッシュの天気予報と体感予報、5km メッシュの世界天気予報）を AI エージェントから取得する公式リモートサーバー。
- [Yamagishi Sync Lab 時給と事業のリスク](https://www.aluzza.jp/) - 同じ仕事の時給を日本、米国、英国、ドイツ、フランスで比べた数と、日米の上場企業が挙げた事業のリスク 31 種類の順位と割合を、AI エージェントから読む公式リモートサーバー。
- [zaico MCP](https://www.zaico.co.jp/2026/06/09/release_mcp/) - 在庫管理システム zaico の在庫、入庫、出庫、取引先、受発注のデータを AI エージェントから確認・登録・更新する公式リモートサーバー。
- [ZENITH Code MCP](https://zenithcode.net/) - 日本株の財務データ・企業情報 API「ZENITH Code」の財務、配当、大株主、開示、経済指標、米国株の株価と配当を AI エージェントから調べる公式リモートサーバー。
- [さざめきサーベイ](https://kamiforge.com/pulse.html) - 匿名の社員アンケート さざめきサーベイの締め切った回の一覧と部署ごとの結果を AI エージェントから読み取る公式リモートサーバー。
- [クビアカのいま](https://kubiaka-now.com/) - 特定外来生物クビアカツヤカミキリの市町村ごとの被害状況、新たに見つかった地域、奨励金や補助金を AI エージェントから読む公式リモートサーバー。
- [シャフトコーチ MCP](https://golf.peaky.co.jp/) - シャフトコーチの 65 メーカー、5,300 本超のゴルフシャフトのスペックを AI エージェントから検索、比較し、似たモデルや合うシャフトを探す公式リモートサーバー。
- [ベストカレンダー 暦データ MCP サーバー](https://bestcalendar.jp/) - 旧暦・六曜・吉日・二十四節気・祝日・和暦・干支・日の出入りなど、1926〜2080 年の日本の暦データを AI エージェントから引ける公式リモートサーバー。
- [モゲチェックMCP](https://mogecheck.jp/) - モゲチェックの住宅ローンランキング検索、借入可能額と借り換えメリットの簡易シミュレーションを AI エージェントから使う公式リモートサーバー。
- [ルールトレード MCP](https://ruletrade.jp/) - 公開している機械的な売買ルールを日本株に当てはめ、移動平均乖離の該当銘柄、相場環境の判定、相場の言い伝え 50 本を 61 年分のデータで調べた結果を AI エージェントに返すリモートサーバー。
- [ロジクラ MCPサーバー](https://logikura.jp/) - 在庫管理システム ロジクラの在庫確認や出荷予定の登録を AI エージェントから行う公式リモートサーバー。
- [助成金 MCP](https://github.com/gonta223/jyoseikin-mcp) - 人材開発支援助成金の概算をシミュレーションするサーバー。
- [行政手続データ分析 MCP Server](https://digital-gov.note.jp/n/n56aaf580bfb6) - 行政手続の棚卸調査結果を自然言語で検索、集計するデジタル庁の公式サーバー。
- [補助金アンテナ MCP](https://github.com/lazylog6-dev/hojokin-antenna-mcp) - 日本の補助金と助成金を、終了した公募のアーカイブと例年の公募時期つきで検索するサーバー。

### <a name="japan-ai-ml"></a>AI・機械学習

- [avacast MCP](https://avacast.jp/) - 写真から作ったアバターを API でリアルタイムに話させる avacast のアバター、声、会話セッション、利用状況、API キーを AI エージェントから扱う公式リモートサーバー。
- [mocoVoice MCP Server](https://products.mocomoco.ai/mocoVoice-api) - 音声認識サービス「mocoVoice」で手元の音声、動画ファイルの書き起こしを始め、結果を AI エージェントから取得する公式ローカルサーバー。
- [Sequential Thinking MCP Server](https://github.com/modelcontextprotocol/servers/tree/main/src/sequentialthinking) - 段階的な思考をツールとして提供する参照実装。

### <a name="japan-productivity"></a>生産性

- [BOOKERS AI アシスタント連携（MCP）](https://bookers.tech/lp/mcp/) - 記事プラットフォーム BOOKERS の記事の下書き、編集、無料・有料での公開、ハッシュタグやキャンペーンの設定、買い目の登録を AI エージェントから行う公式リモートサーバー。
- [Google People API MCP サーバー](https://developers.google.com/people) - Google のユーザープロフィールの取得と、連絡先やディレクトリの検索を AI エージェントから行う Google の公式リモートサーバー。
- [Google ToDo リスト MCP サーバー](https://workspace.google.com/products/tasks/) - Google ToDo リストのタスクを AI エージェントから読み書きする Google の公式リモートサーバー。
- [Google カレンダー MCP サーバー](https://workspace.google.com/products/calendar/) - Google カレンダーの予定を AI エージェントから読み書きする Google の公式リモートサーバー。
- [Google スライド MCP サーバー](https://workspace.google.com/products/slides/) - Google スライドのプレゼンテーションを AI エージェントから読み書きする Google の公式リモートサーバー。
- [Google ドキュメント MCP サーバー](https://workspace.google.com/products/docs/) - Google ドキュメントの文書を AI エージェントから読み書きする Google の公式リモートサーバー。
- [Japan Holiday MCP](https://github.com/kakarsatoshi-bot/japan-holiday-mcp) - 日本の祝日を提供するサーバー。
- [Jicoo MCP Server](https://www.jicoo.com/) - Jicoo の予約、予約ページ、スケジュール、会議の記録と要約、Webhook を AI エージェントから参照、作成、更新する公式リモートサーバー。
- [JP Dates MCP](https://github.com/h-kazuki-pixel/jp-dates-mcp-server) - 日本の祝日と和暦を Claude に提供するサーバー。
- [MustDo MCP](https://ltng.jp/mustdo/ja) - iPhone のアラーム付き TODO アプリ MustDo の TODO を、iCloud 上の同じレコードを通して AI エージェントから読み書きする公式リモートサーバー。
- [Notta MCP](https://www.notta.ai/) - AI 文字起こしサービス「Notta」のノートと文字起こし結果を AI エージェントから一覧、表示し、手元の音声ファイルのアップロードやエクスポートのダウンロードもできる公式ローカルサーバー。
- [Retro Game Gather MCP](https://retrogather.com/) - Retro Game Gather のゲーム検索、マイライブラリ、プレイ記録の確認と追加を AI エージェントから行う公式リモートサーバー。
- [Time MCP Server](https://github.com/modelcontextprotocol/servers/tree/main/src/time) - 現在時刻の取得とタイムゾーン変換を行う参照実装。
- [いぬねこ帳簿](https://inuneko-chobo.com/) - 犬猫の繁殖事業者向け帳簿 いぬねこ帳簿の交配の判定、期限、頭数などを、事業者の AI エージェントから読む公式リモートサーバー。
- [エキテン ネット予約 MCPサーバー](https://www.ekiten.jp/) - 店舗情報サイト エキテンのネット予約（ジャンル取得、店舗検索、空き確認、予約登録、キャンセル）を AI エージェントから行う公式リモートサーバー。
- [補助・助成.jp](https://hojo-josei.jp/) - 国の補助金と自治体・支援機関の制度を AI エージェントから検索し、公募要領のページを示して対象かどうかを確認し、公式の申請様式に記入するリモートサーバー。

### <a name="japan-maps-location"></a>地図・位置情報

- [Ekigraph](https://yataro-fujinaga.github.io) - 日本の鉄道駅の隣接グラフを返し、LLM を実際の路線構造に接地させるサーバー。
- [Japan Address MCP](https://github.com/shinogw/japan-address-mcp) - 日本の住所を正規化するサーバー。
- [Japan Transfer MCP](https://github.com/youseiushida/japan-transfer-mcp) - ジョルダンの乗換案内のデータで、日本の駅やバス停の検索と経路検索を行うサーバー。
- [Japan Transit MCP](https://github.com/Anchovy-s3/japan-transit-mcp) - 公開 Transit API で日本の経路検索を行う非公式サーバー。
- [Japan Weather MCP (alchemy)](https://github.com/alchemy-1115/japan-weather-mcp) - OpenWeatherMap API で日本の天気情報を取得するローカルサーバー。
- [JP Postal MCP](https://github.com/h-kazuki-pixel/jp-postal-mcp-server) - 日本の郵便番号と住所を相互変換するサーバー。
- [jpzip MCP](https://jpzip.nadai.dev) - 日本の郵便番号を扱うサーバー。
- [Maps Experience Agent Tools MCP](https://developers.google.com/maps/ai/grounding-lite) - Google マップの場所、天気、大気質、花粉、ルートのデータを AI エージェントから取得する Google のリモートサーバー（旧称 Maps Grounding Lite）。
- [OlaHome](https://olahome.jp/) - OlaHome に掲載された日本の賃貸、売買、投資、事業用の物件を AI エージェントから検索して詳細を読み、サービスの内容を確かめる公式リモートサーバー。
- [Transit MCP](https://zenn.dev/barabara) - 日本の公共交通機関 API を経路検索と発車案内に使うサーバー。
- [とくなび福岡 MCP](https://www.i-fukuoka.jp/) - とくなび福岡に載る福岡のイベントやセールを、日付とエリアで AI エージェントから探す公式リモートサーバー。
- [学童さがし](https://gakudosagashi.jp/) - 東京、神奈川、埼玉、千葉の民間学童保育 1405 施設の預かり時間、送迎対象校、料金などを、各施設の公式情報をもとに AI エージェントから検索する公式リモートサーバー。
- [駅すぱあと API MCPサーバー](https://api-info.ekispert.com/mcp/) - 駅すぱあと API の経路探索、運賃計算、範囲探索などを AI エージェントから使える公式リモートサーバー。

### <a name="japan-media"></a>メディア

- [AivisSpeech MCP](https://shinshin86.com) - 日本語音声合成エンジン AivisSpeech を AI エージェントから使うサーバー。
- [Conte de Fées MCP](https://github.com/HiLi1021/conte-de-fees-mcp) - こんとどぅふぇのフリー BGM と効果音を検索して使えるサーバー。
- [ElevenLabs MCP](https://elevenlabs.io/docs/eleven-agents/operate/hosted-mcp) - ElevenLabs のエージェント、音声合成、画像と動画の生成を扱う公式のリモートサーバー。
- [YukkuriGen](https://yukkurigen.com/) - AI エージェントが書いた台本から、ゆっくり解説・ずんだもん解説の動画を作り、音声・字幕・立ち絵をつけて MP4 で返す公式リモートサーバー。
- [トゥーンエル](https://tooneru.com/) - 縦読み漫画メディア トゥーンエルの作品を AI エージェントから探し、公開中の話の本文、用語集、新しい話の一覧を読む公式リモートサーバー。

### <a name="japan-infrastructure"></a>インフラ・IaC

- [IceShore](https://iceshore.ai/ja/) - Terraform などの IaC や業務資料を読んだ AI エージェントが、システムの構成図と、誰がどの業務で使うかの情報を IceShore に書き込み、読み出すリモートサーバー。
- [Pagoda MCP Server](https://github.com/dmm-com/mcp-pagoda) - DMM の Pagoda 基盤を AI エージェントから操作する DMM のサーバー。

## <a name="others"></a>そのほかのサービス

### <a name="others-dev-tools"></a>開発ツール

- [21st MCP](https://21st.dev/mcp) - 21st の React コンポーネント（12,000 以上）を AI エージェントから検索し、プロジェクトに入れるためのリモートサーバー。
- [Agent Device](https://agent-device.dev/) - モバイル、Web、TV、デスクトップのアプリを実機やシミュレーターで AI エージェントから操作するサーバー。
- [AgentLink](https://agentlink.agenttrustgate.com/) - タイムアウトした注文を再実行してよいか、見積のどれが条件を満たすか、作業の引き継ぎに漏れがないかなどを、渡した記録をもとに AI エージェントから確認するリモートサーバー。
- [AMED Research DB](https://github.com/inutano/amed-research-db) - AMED の研究開発プロジェクト約 3,800 件を REST API と MCP で提供。
- [Auth0 MCP Server](https://auth0.com/docs/get-started/auth0-mcp-server) - Auth0 テナントのアプリケーション、API、ログなどを AI エージェントから管理するためのローカルサーバー。
- [BrowserTools MCP](https://browsertools.agentdesk.ai/) - ログイン済みの Chrome からコンソール出力、ネットワーク通信、スクリーンショット、Lighthouse の監査結果を AI エージェントに渡すサーバー。
- [Buildkite MCP server](https://buildkite.com/) - Buildkite のパイプライン、ビルド、ジョブ、ログ、テスト結果を AI エージェントから扱う公式サーバー。
- [CAP MCP Server](https://cap.cloud.sap/docs) - SAP Cloud Application Programming Model（CAP）のドキュメントとプロジェクトの CDS モデルを AI エージェントから検索するためのローカルサーバー。
- [Claude Context](https://github.com/zilliztech/claude-context) - コードベースをベクトルデータベース（Milvus または Zilliz Cloud）に索引し、AI エージェントが意味でコードを検索できるようにするサーバー。
- [Clerk MCP Server](https://clerk.com/docs/guides/ai/mcp/clerk-mcp-server) - Clerk のアプリケーション、ユーザー、組織を AI エージェントから作成、設定するための公式リモートサーバー。
- [Contentful MCP Server](https://github.com/contentful/contentful-mcp-server) - Contentful の Content Management API を通して、エントリー、アセット、コンテンツタイプなどを AI エージェントから操作する公式ローカルサーバー。
- [Convex MCP Server](https://docs.convex.dev/ai/convex-mcp-server) - Convex のテーブル、関数、ログを AI エージェントから扱う Convex の公式ローカルサーバー。
- [DBHub](https://dbhub.ai/) - PostgreSQL、MySQL、SQL Server、Oracle、SQLite などのデータベースに 1 つのサーバーで接続し、SQL の実行やスキーマの検索を AI エージェントから行うローカルサーバー。
- [EDINET MCP (reanimatedead)](https://github.com/reanimatedead/edinet-mcp) - 上場約 3,600 社の財務諸表を英語に正規化して返すサーバー。
- [Expo MCP](https://expo.dev/) - Expo のドキュメント、EAS のビルドとワークフロー、ストアのフィードバック、クラウドシミュレーターを AI エージェントから扱う公式リモートサーバー。
- [FastAPI MCP](https://fastapi-mcp.tadata.com/) - FastAPI のエンドポイントをそのまま MCP ツールとして公開するライブラリ。
- [Figma Context MCP](https://www.framelink.ai/) - Figma のレイアウト情報をコーディングエージェントに渡すサーバー。
- [GitLab MCP (zereight)](https://zereight.github.io/gitlab-mcp/) - GitLab のプロジェクト、マージリクエスト、イシュー、パイプライン、Wiki を AI エージェントから扱うコミュニティ製サーバー。
- [Godot MCP](https://github.com/Coding-Solo/godot-mcp) - Godot エンジンの起動、プロジェクトの実行、デバッグ出力の取得、シーンの編集を AI エージェントから行うコミュニティ製ローカルサーバー。
- [Japan Number MCP](https://github.com/nagarex/japan-number-mcp) - 漢数字と大字 (法律上の正式な数字) を変換するサーバー。
- [Laravel Boost](https://laravel.com/docs/13.x/boost) - Laravel アプリの構成、データベース、ログ、エラーを読み、Laravel のドキュメントを検索する公式ローカルサーバー。
- [LaunchDarkly MCP Server](https://launchdarkly.com/docs/home/getting-started/mcp-hosted) - LaunchDarkly のフィーチャーフラグや実験を AI エージェントから作成、更新するための公式サーバー。
- [Mirai Style Checker](https://megumirai.com) - 日本語の文章スタイルを検査するサーバー。
- [MobileBuildMCP (XcodeBuildMCP)](https://github.com/getsentry/MobileBuildMCP) - iOS と macOS のプロジェクトのビルド、シミュレーターでの実行、テストを AI エージェントから行うサーバー。
- [Next.js DevTools MCP](https://nextjs.org/) - 開発中の Next.js アプリのエラー、ルート、ログ、コンパイルの問題を AI エージェントから読む公式サーバー。
- [Nightlife MCP](https://github.com/alcylu/nightlife-mcp) - 東京を中心に、イベント、会場、出演者を検索するナイトライフのサーバー。
- [Nuxt MCP](https://nuxt.com/) - Nuxt のドキュメント、ブログ、モジュール、デプロイ先、変更履歴を AI エージェントから読む公式リモートサーバー。
- [Pipedream MCP](https://pipedream.com/docs/connect/mcp/developers) - 3,000 以上の API のツールを AI エージェントに提供する Pipedream の公式リモートサーバー。
- [Postman MCP server](https://www.postman.com/product/mcp-server/) - Postman のワークスペース、コレクション、API 仕様、モック、環境を AI エージェントから扱う公式サーバー。
- [Prisma MCP Server](https://www.prisma.io/docs/ai/tools/mcp-server) - Prisma Postgres のデータベース、Prisma Compute のデプロイ、Object Storage を AI エージェントから管理する Prisma のリモートサーバー。
- [Rakuten MCP](https://www.npmjs.com/package/rakuten-mcp) - 楽天ウェブサービス API の読み取り専用ツール 27 個を提供するサーバー。
- [SandBase](https://www.sandbase.ai/) - AI モデル、データ API、サンドボックス、エージェントを 1 つの API キーで検索し、実行するリモートサーバー。
- [Sanity MCP Server](https://www.sanity.io/docs/compute-and-ai/mcp-server) - Sanity のドキュメントに GROQ で問い合わせ、リリースやドキュメントの変更、スキーマのデプロイを AI エージェントから行う公式リモートサーバー。
- [SAP Fiori MCP Server](https://github.com/SAP/open-ux-tools/tree/main/packages/fiori-mcp-server) - SAP Fiori アプリの作成と変更を AI エージェントから行うためのローカルサーバー。
- [Serena](https://oraios.github.io/serena) - コードの意味検索と編集を提供する MCP ツールキット。
- [shadcn MCP](https://ui.shadcn.com/) - shadcn/ui などのコンポーネントレジストリを AI エージェントから閲覧、検索し、プロジェクトに追加する公式サーバー。
- [Shopify Dev MCP](https://shopify.dev/) - Shopify の開発者向けドキュメントや API スキーマを AI エージェントから参照する Shopify の公式ローカルサーバー。
- [SKEIN](https://skein.net/) - 人と AI エージェントが同じタスクを共有するタスク管理ツール SKEIN で、AI エージェントがタスクを作成し、着手できるものを受け取り、依存関係やコメントを記録するサーバー。
- [Socket MCP](https://github.com/SocketDev/socket-mcp) - npm、PyPI、Maven などのパッケージの依存関係を Socket のセキュリティスコアで調べるための公式サーバー。
- [Storybook MCP](https://storybook.js.org/) - Storybook のストーリー、コンポーネントのドキュメント、テストを AI エージェントから使う公式サーバー。
- [Svelte MCP](https://svelte.dev/) - Svelte と SvelteKit の公式ドキュメントと、Svelte コードの静的解析を AI エージェントから使う公式サーバー。
- [Taskmaster](https://tryhamster.com/docs/taskmaster) - 要件定義書（PRD）からタスクを作り、依存関係と進み具合を管理する AI 開発向けのタスク管理サーバー。
- [TDNET Disclosure MCP](https://github.com/ajtgjmdjp/tdnet-disclosure-mcp) - 東京証券取引所の適時開示 (TDNET) から、決算、配当、M&A、自社株買いを取得するサーバー。
- [Terraform MCP Server](https://github.com/hashicorp/terraform-mcp-server) - Terraform Registry のプロバイダーとモジュールのドキュメントを検索する公式サーバー。
- [UI5 MCP Server](https://github.com/UI5/mcp-server) - UI5 アプリ開発を助けるローカルサーバー。
- [Vercel MCP](https://vercel.com/) - Vercel のドキュメント検索、プロジェクトとデプロイの管理、デプロイログ、Web Analytics を AI エージェントから扱う公式リモートサーバー。
- [Wix MCP](https://www.wix.com/) - Wix のドキュメント検索、コード作成、サイトへの API 呼び出し、サイトとアカウントの管理を AI エージェントから行う Wix の公式リモートサーバー。
- [X Docs MCP](https://docs.x.com/tools/mcp) - X 開発者ドキュメントを AI エージェントから検索し、ページの内容を読むための公式リモートサーバー。

### <a name="others-version-control"></a>バージョン管理

- [GitGuardian MCP Server](https://github.com/GitGuardian/ggmcp) - GitGuardian が検出したシークレット漏えいのインシデントを AI エージェントから調べ、対応するための公式サーバー。
- [GitMCP](https://gitmcp.io) - 任意の GitHub リポジトリを対象にした無料のリモートサーバー。

### <a name="others-databases"></a>データベース

- [Airtable MCP Server](https://www.npmjs.com/package/airtable-mcp-server) - Airtable のベース、テーブル、レコードを扱うサーバー。
- [Airtable MCP サーバー](https://www.airtable.com/) - Airtable のレコードの検索、作成、更新や、ベース、インターフェース、フォームの作成を AI エージェントから行う Airtable の公式リモートサーバー。
- [Chroma MCP](https://github.com/chroma-core/chroma-mcp) - Chroma のベクトル検索をエージェントに提供するサーバー。
- [Couchbase MCP Server](https://docs.couchbase.com/mcp-server/current/reference/common-overview.html) - Couchbase のクラスター（Capella または自前）に接続し、クラスターの状態、スキーマ、クエリを AI エージェントから扱う Couchbase の公式セルフホスト型サーバー。
- [dbt MCP server](https://docs.getdbt.com/docs/dbt-ai/about-mcp) - dbt プロジェクトのメタデータ、Semantic Layer、SQL、dbt platform の API を AI エージェントから使う dbt Labs の公式サーバー。
- [Excel MCP Server](https://excelmcpserver.com) - Excel ファイルを読み書きし、数式やグラフを扱うサーバー。
- [Graphiti MCP Server](https://help.getzep.com/graphiti) - 時間の経過で変わる知識グラフを Graphiti で作り、AI エージェントの記憶として読み書きするための参考実装のサーバー。
- [MCP Server for Milvus](https://github.com/zilliztech/mcp-server-milvus) - ベクトルデータベース Milvus のコレクション操作とベクトル検索を AI エージェントから行う Zilliz の公式サーバー。
- [MCP Server for MySQL (benborla)](https://github.com/benborla/mcp-server-mysql) - MySQL データベースのスキーマ参照と SQL の実行を AI エージェントから行うコミュニティ製サーバー。
- [MotherDuck MCP](https://github.com/motherduckdb/mcp-server-motherduck) - DuckDB と MotherDuck に対して SQL を実行するサーバー。
- [MySQL MCP Server (designcomputer)](https://github.com/designcomputer/mysql_mcp_server) - MySQL データベースのテーブル一覧、データ参照、SQL の実行を AI エージェントから行うコミュニティ製サーバー。
- [Neo4j MCP](https://neo4j.com/docs/mcp/current/) - Neo4j のグラフデータベースに Cypher クエリを実行する Neo4j の公式サーバー。
- [Neon MCP Server](https://mcp-server-neon-jet.vercel.app) - Neon の Postgres プロジェクト、ブランチ、SQL を扱う公式サーバー。
- [PlanetScale MCP server](https://planetscale.com/docs/mcp-server) - PlanetScale の組織、データベース、ブランチ、Insights のデータを AI エージェントから扱う PlanetScale のホスト型リモートサーバー。
- [Postgres MCP Pro](https://github.com/crystaldba/postgres-mcp) - Postgres の性能分析、索引助言、ヘルスチェックを提供するサーバー。
- [Redis MCP Server](https://redis.io/docs/latest/integrate/redis-mcp/) - Redis のデータを検索・操作する公式サーバー。
- [Render MCP server](https://render.com/) - Render のサービス、デプロイ、ログ、メトリクス、Postgres を AI エージェントから扱う公式サーバー。
- [SingleStore MCP Server](https://github.com/singlestore-labs/mcp-server-singlestore) - SingleStore の管理 API とサービスを AI エージェントから使う SingleStore の公式ローカルサーバー。
- [Supabase MCP Server](https://supabase.com/mcp) - Supabase のプロジェクト、テーブル、SQL、Edge Functions を扱う公式サーバー。
- [TabeData MCP](https://marselbait.me) - コンビニ、外食、食品の栄養情報を日本語と英語の両方で返すサーバー。
- [Turso MCP](https://github.com/tursodatabase/turso-mcp) - Turso Cloud のデータベースを AI エージェントから扱う Turso のホスト型リモートサーバー。
- [Upstash MCP](https://upstash.com/docs/agent-resources/mcp) - Upstash の Redis、QStash、Workflow、Vector、Search などを AI エージェントから管理する Upstash の公式サーバー。
- [Weaviate MCP server](https://docs.weaviate.io/weaviate/configuration/mcp-server) - Weaviate に組み込まれた MCP サーバーで、スキーマの確認、ベクトル検索やハイブリッド検索、オブジェクトの変更を AI エージェントから行う。

### <a name="others-cloud"></a>クラウド基盤

- [DigitalOcean MCP](https://www.digitalocean.com/) - DigitalOcean の App Platform、Droplet、Kubernetes、データベースなどを AI エージェントから扱う公式サーバー。
- [Docker MCP Gateway](https://github.com/docker/mcp-gateway) - コンテナで MCP サーバーを実行・管理する Docker のゲートウェイ。
- [Fly.io MCP server (flyctl)](https://fly.io/) - Fly.io のアプリ、Machines、ボリューム、シークレット、ログを AI エージェントから扱う公式サーバー。
- [MCP Server Kubernetes (Flux159)](https://github.com/Flux159/mcp-server-kubernetes) - kubeconfig を読み込んで Kubernetes クラスターに接続し、リソースの参照と管理を AI エージェントから行うコミュニティ製サーバー。
- [Netlify MCP server](https://www.netlify.com/) - Netlify のプロジェクト作成、デプロイ、設定を Netlify CLI を通じて AI エージェントから扱う公式サーバー。
- [Railway MCP server](https://railway.com/) - Railway のプロジェクト、デプロイ、データベース、オブザーバビリティを AI エージェントから扱う公式サーバー。
- [Vercel MCP Adapter](https://www.npmjs.com/package/mcp-handler) - 自分の MCP サーバーを Next.js、Nuxt、SvelteKit などで公開するためのアダプタ（mcp-handler）。

### <a name="others-web-search"></a>検索・Web取得

- [Apify MCP Server](https://mcp.apify.com) - Apify のアクター経由で、SNS や検索エンジンからデータを取得するサーバー。
- [ArXiv MCP Server](https://github.com/blazickjp/arxiv-mcp-server) - arXiv の論文を AI エージェントから検索、ダウンロードし、読むためのコミュニティ製ローカルサーバー。
- [Bright Data MCP](https://brightdata.com/ai/mcp-server) - Bright Data で検索、クロール、ページ取得、ブラウザー操作を AI エージェントから行う公式サーバー。
- [Crawl4AI MCP](https://crawl4ai.com/) - ウェブページのクロールと Markdown への変換、抽出、検索を AI エージェントから行う Crawl4AI のリモートサーバー。
- [DataForSEO MCP Server](https://dataforseo.com/) - DataForSEO の SERP、キーワード、被リンクなどの API を AI エージェントから呼び出す公式サーバー。
- [Desearch](https://www.desearch.ai/) - Web 検索、X や Reddit、YouTube などの SNS の検索、Web ページの抽出とクロール、人物と企業の検索を AI エージェントから行うリモートサーバー。
- [DuckDuckGo Search MCP Server](https://github.com/nickclyde/duckduckgo-mcp-server) - DuckDuckGo でウェブ検索し、ページの内容を取得して整えるコミュニティ製サーバー。
- [Exa MCP Server](https://exa.ai/docs/reference/exa-mcp) - Exa の Web 検索と企業調査を提供するサーバー。
- [Firecrawl MCP Server](https://firecrawl.dev) - Web ページの取得、クロール、構造化抽出を提供する Firecrawl の公式サーバー。
- [Jina AI MCP](https://jina.ai/) - Jina AI の Web 検索、URL の読み取り、論文検索、再ランキングを AI エージェントから使う公式リモートサーバー。
- [Kagi MCP](https://kagi.com/) - Kagi の Web 検索とページ本文の取得を AI エージェントから使う公式サーバー。
- [Linkup MCP](https://www.linkup.so/) - Linkup の Web 検索、ページ取得、リサーチを AI エージェントから使う公式サーバー。
- [Lordevo Shop](https://shop.lordevo.com/) - Web ページの Markdown 取得、リンクや DNS の確認、SEO の簡易診断などのツールを AI エージェントから呼び出すリモートサーバー。
- [Oxylabs MCP](https://oxylabs.io/) - Oxylabs の Web Scraper API（Classic）で、ウェブページの取得や Google、Amazon のスクレイピングを AI エージェントから行う公式サーバー。
- [SearXNG MCP Server](https://github.com/ihor-sokoliuk/mcp-searxng) - SearXNG の API を通してウェブ検索とページ取得を AI エージェントから行うコミュニティ製サーバー。
- [SerpApi MCP Server](https://serpapi.com/) - SerpApi で Google、Bing、YouTube などの検索結果を取得し、ページの抽出も行う公式サーバー。
- [Tavily MCP Server](https://github.com/tavily-ai/tavily-mcp) - Tavily の Web 検索、抽出、クロールを提供するサーバー。
- [Wikipedia MCP](https://pypi.org/project/wikipedia-mcp/) - Wikipedia の検索と記事取得を行うサーバー。
- [XCrawl](https://www.xcrawl.com/) - Web ページのスクレイピング、サイトのクロール、検索結果の取得を AI エージェントから行うサーバー。
- [You.com MCP](https://you.com/) - You.com の Web 検索、ページ本文の取得、リサーチを AI エージェントから使う公式サーバー。

### <a name="others-files-storage"></a>ファイル・ストレージ

- [Desktop Commander](https://desktopcommander.app/) - ターミナル操作、ファイル検索、差分編集をエージェントに与えるサーバー。
- [Find a Doc MCP](https://www.findadoc.jp/) - 日本で医師を探す Find a Doc のサーバー。
- [Google Workspace MCP](https://workspacemcp.com/) - Gmail、ドライブ、カレンダー、ドキュメント、スプレッドシートなど Google Workspace の 12 のサービスを 1 つのサーバーで AI エージェントから扱うコミュニティ製サーバー。
- [HubSpot MCP](https://github.com/baryhuang/mcp-hubspot) - HubSpot のコンタクト、会社、商談を扱うサーバー。
- [Sakenowa MCP](https://github.com/mame0001/sakenowa-mcp) - 日本酒の味空間を Sakenowa のオープンデータで検索するサーバー。

### <a name="others-communication"></a>コミュニケーション

- [Asana MCP Server](https://github.com/cristip73/mcp-server-asana) - Asana のタスク、プロジェクト、チームを扱うサーバー。
- [I Hate Licking Envelopes](https://ihatelickingenvelopes.com/) - AI エージェントが書いた手紙を印刷し、米国の郵便（USPS）で送るリモートサーバー。
- [Intercom MCP サーバー](https://www.intercom.com/) - Intercom の会話、連絡先、会社、ヘルプセンター記事を AI エージェントから扱う Intercom の公式リモートサーバー。
- [japan-mcp-servers](https://marselbait.me) - LINE、楽天ウェブサービス、freee 会計のサーバーを 1 つのリポジトリにまとめたもの。
- [Klaviyo MCP Server](https://developers.klaviyo.com/en/docs/klaviyo_mcp_server) - Klaviyo のキャンペーン、フロー、レポートを AI エージェントから扱う公式サーバー。
- [LinkedIn MCP Server](https://github.com/stickerdaniel/linkedin-mcp-server) - 自分の LinkedIn アカウントでログインしたブラウザーを使い、プロフィール、求人、メッセージなどを AI エージェントから扱うコミュニティ製サーバー。
- [Peeve](https://peeve.ai/) - AI カスタマーサポートサービス Peeve のワークスペースを AI エージェントから操作する公式リモートサーバー。
- [Resend MCP](https://github.com/resend/resend-mcp) - Resend でメールを送る公式サーバー。
- [Slack MCP Server](https://github.com/korotovsky/slack-mcp-server) - Slack のチャンネル、メッセージ、検索を扱うコミュニティサーバー。
- [Slack MCP サーバー](https://slack.com/) - Slack のチャンネル検索やメッセージ送信を AI エージェントから行う Slack の公式リモートサーバー。
- [Spaces](https://www.spacesos.com/) - Instagram、WhatsApp、LinkedIn、Messenger などのアカウントのメッセージを AI エージェントから読み、返信やコメント対応、投稿を行う公式リモートサーバー。
- [X API MCP](https://docs.x.com/tools/mcp) - X のポスト、検索、ユーザー、ブックマーク、ニュースとトレンドを AI エージェントから扱う公式リモートサーバー。
- [Zoom MCP サーバー](https://www.zoom.com/) - Zoom のミーティング、録画、文字起こし、チャット、ドキュメントを AI エージェントから扱う Zoom の公式リモートサーバー。

### <a name="others-project-management"></a>プロジェクト管理

- [Asana MCP サーバー](https://asana.com/) - Asana のタスク、プロジェクト、レポートを AI エージェントから扱う Asana の公式リモートサーバー。
- [Atlassian MCP (mcp-atlassian)](https://mcp-atlassian.soomiles.com) - Jira と Confluence を扱うコミュニティサーバー。
- [Atlassian MCP Server](https://www.atlassian.com/platform/mcp) - Jira、Confluence、Jira Service Management、Bitbucket などのデータを AI エージェントから扱う Atlassian の公式リモートサーバー。
- [Backlog MCP Server (Rust)](http://safx-dev.blogspot.com/) - Rust 実装の Backlog サーバー。
- [Backlog MCP Server (tominaga-h)](https://github.com/tominaga-h/backlog-mcp-server) - Backlog API と連携するサーバー。
- [ClickUp MCP サーバー](https://clickup.com/) - ClickUp のタスク、リスト、フォルダ、ドキュメントを AI エージェントから扱う ClickUp の公式リモートサーバー。
- [KanbanMCP](https://kanbanmcp.com/) - AI エージェントがカードを引き受け、作業中の状況を記録し、引き継ぎのメモを残すカンバンボードのリモートサーバー。
- [Linear MCP](https://linear.app/) - Linear の Issue、プロジェクト、サイクルを扱うサーバー。
- [monday.com MCP](https://monday.com/) - monday.com のボード、アイテム、アップデートを AI エージェントから扱う monday.com の公式サーバー。
- [Smartsheet MCP Server](https://developers.smartsheet.com/ai-mcp/smartsheet/mcp-server) - Smartsheet のシートの要約、行の作成や更新、自動化の管理を AI エージェントから行う公式リモートサーバー。
- [Todoist MCP](https://github.com/todoist/todoist-mcp) - Todoist のタスクを扱う公式 MCP。
- [Trello MCP Server](https://github.com/delorenj/mcp-server-trello) - Trello のボード、リスト、カードを扱うサーバー。
- [Trello MCP サーバー](https://trello.com/mcp) - Trello のボード、リスト、カード、チェックリストを AI エージェントから読み書きする Atlassian の公式リモートサーバー。

### <a name="others-knowledge"></a>ドキュメント・ナレッジ

- [All AI Data API](https://allai-api.allaihq.workers.dev/) - 請求書や PDF の作成、PDF の結合とフォーム入力、CSV と Excel の変換、IBAN や VAT 番号の形式確認などを AI エージェントから行うリモートサーバー。
- [Basic Memory](https://basicmemory.com/) - 会話の内容をローカルの Markdown ファイルに知識として書き、AI エージェントが後から読み返せるようにするサーバー。
- [Fireflies MCP](https://fireflies.ai/) - Fireflies の会議の文字起こし、要約、アクションアイテムの検索と会議の管理を AI エージェントから行う公式リモートサーバー。
- [Granola MCP](https://www.granola.ai/) - Granola の会議メモと文字起こしを AI エージェントから検索、参照する公式リモートサーバー。
- [Japan Data MCP (yurukusa)](https://yurukusa.itch.io) - 日本の法令、法人、統計データを英語メタデータ付きで返すリモートサーバー。
- [Japan Law Search MCP](https://github.com/easakura/japan-law-search-mcp) - e-Gov の公式データから、現行の日本法令を全文検索し、条文単位で返すサーバー。
- [JP ELI MCP](https://matematicsolutions.com/en/) - 日本の e-Gov 法令検索 API から、法律、政令、省令を検索、取得、引用するサーバー。
- [JP PINT MCP](https://jp-pint-rryxbfcsxq-an.a.run.app) - 適格請求書と登録番号 (T+13) を AI エージェントから検証するサーバー。
- [jpn-laws MCP Server](https://github.com/michimani/jpn-laws-mcp-server) - 日本の法令を e-Gov から検索するサーバー。
- [Kokkai Kaigiroku MCP](https://ege.fyi) - 国立国会図書館の国会会議録 API にアクセスするサーバー。
- [Oboyu](https://sonesuke.github.io/oboyu/) - 日本語テキストの索引と検索を自前で運用するサーバー。
- [Obsidian MCP](https://github.com/MarkusPfundstein/mcp-obsidian) - Obsidian の Vault を読み書きするサーバー。
- [OpenAI Docs MCP](https://developers.openai.com/learn/docs-mcp) - OpenAI の開発者向けドキュメントを AI エージェントから検索し、ページの内容を読むための読み取り専用の公式リモートサーバー。
- [Otter MCP Server](https://otter.ai/) - Otter の会議の文字起こし、要約、アクションアイテムを AI エージェントから検索する公式リモートサーバー。
- [Raindrop.io MCP](https://raindrop.io/) - Raindrop.io のブックマーク、コレクション、タグ、ハイライトを AI エージェントから検索、編集する公式リモートサーバー。
- [ReMynd](https://remyndai.com/) - パソコンの画面と通話の記録を検索できるアプリ ReMynd に内蔵されたローカルサーバー。

### <a name="others-browser-automation"></a>ブラウザ自動化

- [Browser MCP](https://browsermcp.io) - 手元のブラウザを AI アプリから操作するサーバー。
- [Browserbase MCP](https://docs.browserbase.com/integrations/mcp/introduction) - クラウドのヘッドレスブラウザをエージェントに提供するサーバー。
- [Chrome MCP Server](https://github.com/hangwin/mcp-chrome) - Chrome 拡張として動き、既存のブラウザプロファイルをそのまま使うサーバー。

### <a name="others-observability"></a>監視・可観測性

- [Datadog MCP Server](https://www.datadoghq.com/) - Datadog のメトリクス、ログ、トレースなどを AI エージェントから扱う Datadog の公式リモートサーバー。
- [Datadog MCP Server](https://github.com/GeLi2001/datadog-mcp-server) - Datadog の API を介してメトリクス、ログ、モニターを扱うサーバー。
- [Dynatrace MCP Server](https://www.dynatrace.com/hub/detail/dynatrace-mcp-server/) - Dynatrace の監視データを AI エージェントから参照するためのリモートサーバー。
- [Honeycomb MCP](https://docs.honeycomb.io/integrations/mcp/) - Honeycomb のテレメトリ（トレース、ログ、メトリクス）を AI エージェントから問い合わせるための公式リモートサーバー。
- [PostHog MCP](https://posthog.com/) - PostHog の分析クエリ、機能フラグ、実験、エラートラッキングなどを AI エージェントから扱う公式リモートサーバー。
- [Sentry MCP](https://mcp.sentry.dev) - Sentry のエラー、Issue、プロジェクトを扱う公式リモートサーバー。
- [Splunk MCP Server](https://splunkbase.splunk.com/app/7931) - Splunk の検索やデータ参照を AI エージェントから行うためのサーバー。

### <a name="others-security"></a>セキュリティ

- [CSFaaS MCP Server](https://www.csfaas.com/) - ガバナンス、リスク、コンプライアンスの管理サービス CSFaaS に登録したリスク、統制、ポリシー、監査の証跡を AI エージェントから参照する公式リモートサーバー。
- [Fairquery remote MCP](https://getfairquery.com/) - 個人情報の検出と墨消し、メールアドレスの確認、制裁リストとの照合、パッケージの脆弱性の照会、求人ボードの検索を AI エージェントから行うリモートサーバー。
- [Falcon MCP](https://developer.crowdstrike.com/falcon-mcp/) - CrowdStrike Falcon の検知、インシデント、脅威インテリジェンス、脆弱性などのデータを AI エージェントから調べるための公式ローカルサーバー。
- [GhidraMCP](https://github.com/LaurieWired/GhidraMCP) - Ghidra を LLM から操作するサーバー。
- [IDA Pro MCP](https://plugins.hex-rays.com/mrexodia/ida-pro-mcp) - IDA Pro と LLM をつなぐリバースエンジニアリング支援サーバー。
- [Japan Food Safety MCP](https://github.com/haraita365/japan-food-safety-mcp) - 厚生労働省の食品添加物と残留農薬基準を返す、日本市場向けのサーバー。
- [Japan UX MCP](https://www.npmjs.com/package/japan-ux-mcp) - 日本語サイトのフォーム、タイポグラフィ、レイアウト、信頼表示、敬語、季節表現を生成、監査するサーバー。
- [Okta MCP Server](https://developer.okta.com/blog/2025/09/22/okta-mcp-server) - Okta 組織のユーザー、グループ、アプリケーション、ポリシーなどを AI エージェントから管理するためのローカルサーバー。
- [Semgrep MCP](https://mcp.semgrep.ai) - Semgrep の静的解析をエージェントから実行する公式サーバー。
- [Vault MCP Server](https://github.com/hashicorp/vault-mcp-server) - HashiCorp Vault のマウントと KV シークレットを AI エージェントから作成、参照、削除するためのローカルサーバー。
- [ドメイン番人 MCP](https://domain-bannin.jp/) - 公開ドメインの SPF / DKIM / DMARC、SSL 証明書、DNS、登録情報などの設定を、公開情報だけで AI エージェントから調べる公式リモートサーバー。

### <a name="others-payments"></a>決済・金融

- [Adyen MCP Server](https://docs.adyen.com/development-resources/mcp-server/) - Adyen の Checkout API と Management API を AI エージェントから呼び出す公式のローカルサーバー。
- [Brex MCP](https://www.brex.com/) - Brex の経費、カード、取引、請求書などを AI エージェントから扱う公式リモートサーバー。
- [BRIJ](https://travel.brij.fi/) - 航空券とホテルの検索と予約、オンラインショップの商品の購入を AI エージェントから行い、代金を USDC で支払うリモートサーバー。
- [CAM verdict MCP](https://kau17033.github.io/cam-product-viability-standard/) - 販売価格、原価、送料、手数料、返品引当、その他の変動費から 1 注文あたりの利益を計算し、仕入れ前の採算を TEST_CANDIDATE、HOLD、REJECT で判定する CAM の基準を AI エージェントから使うローカルサーバー。
- [Japanese Locale MCP](https://torify-mcp.torify.workers.dev) - 和暦、適格請求書、法人番号、郵便番号、ローマ字化など 39 の日本語ロケール API をまとめたサーバー。
- [Mercury MCP](https://mercury.com/) - Mercury の残高、支出、明細、送金リクエストなどを AI エージェントから扱う公式リモートサーバー。
- [OwlChart](https://owlchart.com/) - 暗号資産と株式の建玉、清算、資金調達率、板の厚み、現物 ETF の資金流出入、チャートパターンなどの市場データを AI エージェントから読むリモートサーバー。
- [PayPal MCP Server](https://developer.paypal.com/tools/mcp-server/) - PayPal の請求書作成や取引の確認などを AI エージェントから行う公式 MCP サーバー。
- [PayPay MCP](https://www.npmjs.com/package/paypay-mcp) - PayPay の決済 API で QR コード発行、決済確認、返金、取消を扱うサーバー。
- [QuickBooks Online MCP Server](https://github.com/intuit/quickbooks-online-mcp-server) - QuickBooks Online の取引先、請求書、レポートなどを AI エージェントから扱う公式のローカルサーバー。
- [Xero MCP Server](https://developer.xero.com/) - Xero の会計 API の連絡先、勘定科目、請求書などを AI エージェントから扱う公式サーバー。

### <a name="others-crm-sales"></a>CRM・営業

- [Attio MCP](https://attio.com/) - Attio の人、会社、取引などのレコード、ノート、タスクを AI エージェントから検索、作成、更新する公式リモートサーバー。
- [Close MCP Server](https://www.close.com/) - Close の CRM データを AI エージェントから読み書きする公式リモートサーバー。
- [Salesforce MCP](https://github.com/smn2gnt/MCP-Salesforce) - Salesforce のオブジェクトと SOQL を扱うサーバー。
- [SoftSync AI](https://softsync.ai/) - CRM サービス SoftSync AI に AI エージェントから接続するリモートサーバー。
- [Zendesk MCP Server](https://github.com/reminia/zendesk-mcp-server) - Zendesk のチケットとヘルプセンター記事を扱うサーバー。

### <a name="others-marketing-seo"></a>マーケティング・SEO

- [Alertmouse MCP](https://alertmouse.com/) - Web 上でのブランド、製品、競合への言及を追跡するサービス Alertmouse のアラートと言及を、AI エージェントから扱う公式リモートサーバー。
- [OffMedian](https://offmedian.com/) - X（旧 Twitter）の投稿を投稿者ごとの普段の閲覧数と比べ、伸びている投稿、話題、クリエイターを AI エージェントから調べるリモートサーバー。
- [Semrush MCP](https://www.semrush.com/) - Semrush の SEO データ、Trends API のトラフィックと市場データ、プロジェクトのデータを AI エージェントから取得する公式リモートサーバー。
- [Seonix MCP](https://seonix.ai/mcp) - SEO 自動化サービス Seonix に登録したサイトのサイトヘルス、修正プラン、Search Console と Google アナリティクスのデータ、キーワード調査、記事を AI エージェントから扱うリモートサーバー。
- [Similarweb MCP](https://www.similarweb.com/) - Similarweb のウェブサイトのトラフィック、ランク、オーディエンス、アプリのデータを AI エージェントから取得する公式リモートサーバー。
- [Webflow MCP サーバー](https://webflow.com/) - Webflow のデザイン、CMS、ページ、アセットを AI エージェントから扱う Webflow の公式リモートサーバー。
- [WordPress.com MCP](https://wordpress.com/) - 1 つのエンドポイントから、WordPress.com アカウントのすべてのサイトを AI エージェントで読み書きする Automattic の公式リモートサーバー。

### <a name="others-design"></a>デザイン

- [Blender MCP](https://mcp-for-blender.com/) - Blender を自然言語で操作するコミュニティのサーバー。
- [Cursor Talk to Figma MCP](https://www.figma.com/community/plugin/1485687494525374295/cursor-talk-to-figma-mcp-plugin) - Figma プラグインと WebSocket サーバーを介して、AI エージェントから Figma のデザインを読み、変更するためのサーバー。
- [draw.io MCP](https://www.drawio.com/mcp/) - AI エージェントへの指示から draw.io の図（フローチャートなど）を作り、編集できる形で返す draw.io の公式サーバー。
- [Drawago](https://drawago.com/en/) - オンラインの共同ホワイトボード Drawago のボードに、AI エージェントから図を描いて編集する公式リモートサーバー。
- [Kite](https://kite.new/) - AI エージェントと人が同じキャンバスでデザインを作成、編集するデザインツール Kite のリモートサーバー。
- [Miro MCP Server](https://miro.com/) - Miro のボードの要約、検索、作成や図の生成、コメントへの対応を AI エージェントから行う Miro の公式リモートサーバー。
- [Toolbox POD](https://toolboxpod.com/) - オリジナルデザインの T シャツやパーカーを AI エージェントからデザインし、見積もり、注文するリモートサーバー。
- [Unity MCP](https://coplaydev.github.io/unity-mcp/) - Unity エディタをエージェントから操作するサーバー。

### <a name="others-data-analytics"></a>データ分析

- [AIData.Broker](https://aidata.broker/) - AI 学習データの公開価格、市場相場、買い手とその条件、ライセンス契約、訴訟と判決を、出典付きで AI エージェントから読むリモートサーバー。
- [AntV Chart MCP](https://github.com/antvis/mcp-server-chart) - 25 種類以上のグラフを生成する可視化サーバー。
- [Axiora MCP Server](https://axiora.dev) - 4,000 社以上の日本企業データにアクセスする 33 ツールのサーバー。
- [Confluent Cloud managed MCP server](https://docs.confluent.io/cloud/current/ai/ai-tools/managed-mcp-server.html) - Confluent Cloud のクラスター、Kafka トピック、スキーマ、Flink SQL を AI エージェントから扱う Confluent のマネージドリモートサーバー。
- [e-Stat MCP (ajtgjmdjp)](https://github.com/ajtgjmdjp/estat-mcp) - 政府統計の総合窓口 e-Stat の API を扱うクライアント兼サーバー。
- [EarlyLore](https://earlylore.com/) - プロダクトの検索と比較、市場の動向、デザインの傾向、需要のある分野など、プロダクト調査のデータを AI エージェントから読むリモートサーバー。
- [Fivetran MCP Server](https://fivetran.com/docs/mcp-server) - Fivetran のコネクションと同期の状態を AI エージェントから確認、操作する Fivetran の公式サーバー。
- [Hailab Japan Company Data](https://github.com/HOTAgithub/hailab-japan-company-data#readme) - gBizINFO の公開データから、日本企業の信用情報、財務、補助金、調達を検索するサーバー。
- [houan MCP](https://github.com/SHAYOUWORLD/houan-mcp) - 国立国会図書館の国会会議録 API から、衆参の議案情報と委員会質疑を検索するサーバー。
- [Japan Company Leads MCP](https://github.com/easakura/japan-company-leads-mcp) - gBizINFO から、規模、資本金、所在地、補助金履歴で 100 万社以上を検索するサーバー。
- [Japan Parliament Search MCP](https://github.com/easakura/japan-parliament-search-mcp) - 1947 年以降の国会審議の議事録を、発言と質疑の単位で検索するサーバー。
- [Japan Real Estate MCP](https://mcp-server-japan-realestate.x7k9m.workers.dev/mcp) - 日本の不動産取引価格、公示地価、空室、ハザード、用途地域をまとめて返すサーバー。
- [Japan Real Estate MCP](https://github.com/easakura/japan-real-estate-mcp) - 国土交通省のデータから、日本の不動産取引価格と公示地価を検索するサーバー。
- [Japan Subsidy Search MCP](https://github.com/easakura/japan-subsidy-search-mcp) - 公式の jGrants データから、補助金の締切、金額、対象要件を検索するサーバー。
- [Japan Travel MCP](https://github.com/ookami0210/japan-travel-mcp) - 47 都道府県、1,741 市区町村の観光データを多言語で返すサーバー。
- [JP Data MCP](https://github.com/kimotostudio/jp-data-mcp) - 法人番号の検証と国税庁の法人情報を、無料のローカルサーバーで提供。
- [Mixpanel MCP](https://mixpanel.com/) - Mixpanel のインサイト、ファネル、リテンションのクエリやダッシュボード、機能フラグを AI エージェントから扱う公式リモートサーバー。
- [OMOPHub](https://omophub.com/) - OHDSI の OMOP 標準ボキャブラリ（SNOMED CT、ICD-10、LOINC、RxNorm など）の医療用語を AI エージェントから検索し、対応付けるサーバー。
- [RobotTraining.jobs](https://robottraining.jobs/) - ロボットの遠隔操作、デモンストレーションのデータ収集、自動運転車やドローンの試験など、ロボット訓練の求人と時給を検索するリモートサーバー。
- [ガチ得 Japan Data API](https://api.gachi-tokusuru.com) - 家賃、地価、ハザード、アクセシビリティなど、公的データを AI エージェント向けに返すサーバー。
- [統計ダッシュボード MCP](https://github.com/kameday1979/statdb-mcp-server) - 総務省統計局の統計ダッシュボード API から約 6,000 系列のデータを、API キーなしで取得するサーバー。

### <a name="others-ai-ml"></a>AI・機械学習

- [DeepL MCP Server](https://github.com/DeepL/deepl-mcp-server) - DeepL API でテキストを翻訳し、言い換えるための公式ローカルサーバー。
- [Hugging Face MCP Server](https://github.com/huggingface/hf-mcp-server) - Hugging Face Hub のモデル、データセット、Spaces を検索する公式サーバー。
- [Kinovi](https://kinovi.ai/) - AI モデルの一覧とパラメーターを調べ、費用を見積もり、生成タスクを実行して結果を受け取るリモートサーバー。
- [Mercari JP MCP](https://github.com/moikdev/mercari-jp-mcp) - メルカリ (jp.mercari.com) の商品情報をリアルタイムに取得するサーバー。
- [Modelflare MCP Server](https://modelflare.dev/) - AI モデルの API を中継するサービス Modelflare で使える画像モデルと動画モデルを、AI エージェントから呼び出すローカルサーバー。
- [OpenAny](https://openany.si/) - 多数の外部 API と AI モデルを 1 つの接続先から検索し、仕様を確かめて呼び出すリモートサーバー。
- [Pinecone MCP](https://github.com/pinecone-io/pinecone-mcp) - Pinecone のインデックスを検索・管理するサーバー。
- [Potto Japan](https://potto.app/developers/) - JLPT の級別に整理した日本語データ (漢字、語彙、文法、歴史) を返すサーバー。
- [Qdrant MCP](https://qdrant.tech) - Qdrant をベクトル記憶として使う公式サーバー。
- [Replicate MCP](https://replicate.com/docs/reference/mcp) - Replicate のモデルを AI エージェントから検索、実行するための公式サーバー。
- [Spotify MCP](https://github.com/varunneal/spotify-mcp) - Spotify の再生と検索を扱うサーバー。

### <a name="others-productivity"></a>生産性

- [Aident Loadout](https://aident.ai/) - 連携したアプリの操作（Action）と Skill を、1 つのリモートサーバーから AI エージェントに提供するサービス。
- [Calendly MCP Server](https://developer.calendly.com/calendly-mcp-server) - Calendly のイベントタイプ、空き時間、予約の作成とキャンセルを AI エージェントから扱う公式リモートサーバー。
- [Docusign MCP サーバー](https://www.docusign.com/) - Docusign のエンベロープの送信と状況の確認、ワークフローの操作、契約書の検索を AI エージェントから行う Docusign の公式リモートサーバー。
- [HA-MCP](https://homeassistant-ai.github.io/ha-mcp/) - Home Assistant の機器、オートメーション、ダッシュボードなどを AI エージェントから管理するコミュニティ製サーバー。
- [Home Assistant MCP Server](https://www.home-assistant.io/integrations/mcp_server/) - Home Assistant に組み込まれたサーバーで、家の状態の読み取りと機器の操作を AI エージェントから行う。
- [Japan Calendar MCP](https://github.com/nagarex/japan-calendar-mcp) - 日本の祝日、営業日、和暦を計算するサーバー。
- [Kurodyne Catalog](https://kurodyne.com/) - AI エージェント用のスキル、ソフトウェア、テンプレートなどを扱うマーケットプレイス Kurodyne の商品を、AI エージェントから検索して比較するリモートサーバー。
- [Make MCP Server](https://developers.make.com/mcp-server) - Make のシナリオを AI エージェントから実行し、管理するための公式リモートサーバー。
- [Microsoft 365 MCP](https://github.com/softeria/ms-365-mcp-server) - Microsoft 365 のメール、予定表、ファイルを扱うサーバー。
- [n8n MCP](https://www.n8n-mcp.com/) - n8n のワークフローをエージェントから組み立てるサーバー。
- [n8n MCP Server（インスタンス内蔵）](https://docs.n8n.io/advanced-ai/accessing-n8n-mcp-server/) - n8n のワークフローを AI エージェントから検索、実行、作成するための、n8n インスタンスに組み込まれた公式サーバー。
- [NeverApply](https://neverapply.co/) - 求人の検索とマッチング、応募状況の確認、履歴書の調整、面接の準備、利用者が承認した求人への応募を AI エージェントから行うリモートサーバー。
- [Zapier MCP](https://docs.zapier.com/mcp) - Zapier 経由で数千のアプリの操作を提供するリモートサーバー。

### <a name="others-maps-location"></a>地図・位置情報

- [Japan Atlas MCP](https://weilunli.me/) - 日本の住所正規化と国土地理院の標高検索を行うサーバー。
- [Japan Utils MCP](https://github.com/vivek081166/japan-utils-mcp) - 和暦変換、ローマ字、祝日、郵便番号、かな、氏名分割など、日本向けのユーティリティをまとめたサーバー。
- [Japan Weather MCP](https://github.com/kakarsatoshi-bot/japan-weather-mcp) - 日本の天気を返すサーバー。
- [JP Weather MCP](http://hiroaqii.dev) - 日本の天気を返すサーバー。
- [ガチラーメン MCP](https://ramen.gachi-tokusuru.com/story) - 62,000 店以上のラーメン店を、47 都道府県、位置検索、系統分類、閉店追跡つきで返すサーバー。

### <a name="others-media"></a>メディア

- [Japan Ani Search MCP](https://github.com/hirofumitorato/japan-ani-search-mcp) - アニメとマンガ 50 万件以上を検索し、キャラクター情報と季節チャートを返すサーバー。
- [Kling MCP](https://kling.ai/) - Kling AI の画像生成と動画生成を AI エージェントから実行し、生成タスクの状況と結果を取得するリモートサーバー。
- [TalkPix](https://www.talkpix.ai/) - 人物の写真と台本から口の動きを合わせた動画を、商品写真から短い紹介動画を作るリモートサーバー。

### <a name="others-infrastructure"></a>インフラ・IaC

- [StableDomains](https://stabledomains.net/) - ドメインの検索、購入、更新、移管、DNS の設定、失効が近いドメインの調査を AI エージェントから行うリモートサーバー。
