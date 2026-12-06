// 追加教材。章は学習用の編成で、出典のページ番号はPDF上のページです。
const IT_PASSPORT_EXPANSION = [
  {id: 'business-analysis', title: '企業活動・業務分析', rows: [
    ["csr","CSR","シーエスアール","企業が社会や環境に対して負う責任。","法令順守に加え、事業が従業員、取引先、地域や環境に与える影響を考慮する。","環境負荷の削減や公正な取引。",8],
    ["bcp","BCP","ビーシーピー","災害時などに重要事業を継続・復旧するための計画。","優先業務、代替手段、復旧目標と担当者を事前に定める。","地震時の代替拠点を決める。",8],
    ["bcm","BCM","ビーシーエム","事業継続の計画・訓練・改善を継続的に管理する活動。","訓練で計画の弱点を発見し、担当者や取引先の変更を反映する。","BCPを作って終わりにせず訓練する。",8],
    ["ooda","OODAループ","ウーダループ","観察・状況判断・意思決定・行動を繰り返す。","現場を観察し、状況を意味付けして行動を選び、その結果を次の観察へ戻す。","変化する状況に対応する。",8],
    ["dx","DX","ディーエックス","デジタル技術を活用して事業や組織を変革すること。","データとデジタル技術を使い、商品・サービス、業務や組織のあり方を変える。","紙の電子化だけでなく業務や価値を変える。",9],
    ["pareto-chart","パレート図","","項目別の数量を降順に並べ累積比率を示す図。","棒は項目別の量、折れ線は上位項目からの累積割合を表す。","苦情の主要原因を見つける。",10],
    ["abc-analysis","ABC分析","エービーシー分析","金額や重要度などで対象をグループ分けする手法。","売上額などの寄与度に応じて区分し、在庫確認や発注の頻度を変える。","売上寄与の大きい商品を重点管理。",10],
    ["cause-effect","特性要因図","","結果とその要因の関係を整理する図。","魚の骨の形で主な要因を枝に分け、調査すべき仮説を整理する。","不良の原因を人・設備などに分ける。",10],
    ["histogram","ヒストグラム","","数値を区間に分け度数を示す図。","区間ごとの件数を比べると、ばらつき、偏り、山の数を読み取れる。","作業時間の分布を調べる。",10],
    ["scatter-plot","散布図","","二つの変数の関係を点で示す図。","二つの値を一組として点を打つ。相関が見えても因果関係は別途確認する。","気温と売上の関係を見る。",10]
  ]},
  {id: 'finance-strategy', title: '会計・財務・経営戦略', rows: [
    ["balance-sheet","貸借対照表","","一定時点の資産・負債・純資産を示す表。","資産の額は負債と純資産の合計に等しく、資産の調達元を確認できる。","会社の財産のスナップショット。",11],
    ["income-statement","損益計算書","","一定期間の収益・費用・利益を示す表。","売上から対応する費用を差し引き、期間中にどれだけ利益が出たかを見る。","一年間の成績表。",11],
    ["break-even","損益分岐点","","売上高と総費用が等しくなる点。","単価から単位当たり変動費を引いた額で固定費を回収する。販売数量の分岐点は固定費をその額で割る。","固定費100万円、単価1000円、変動費600円なら2500個。",11],
    ["roe","ROE","アールオーイー","自己資本に対してどれだけ利益を上げたかを示す指標。","典型的な式は当期純利益を自己資本で割る。比較時には期中平均など分母の定義をそろえる。","当期純利益が10、平均自己資本が40なら25パーセント。",11,"finance"],
    ["roa","ROA","アールオーエー","総資産に対してどれだけ利益を上げたかを示す指標。","事業に使う資産全体を基準にする。比較時は利益の種類と資産の集計方法をそろえる。","同じ算定方法で利益が10、総資産が100なら10パーセント。",11,"finance"],
    ["ppm","PPM","ピーピーエム","市場成長率と相対的市場占有率で事業を分類する手法。","成長率と競争上の立ち位置から、資金を投入する事業と資金を生む事業を見極める。","花形・問題児・金のなる木・負け犬の四象限。",18],
    ["value-chain","バリューチェーン","","企業の価値を生み出す活動の連鎖。","調達や製造、販売などの活動ごとに、付加価値やコストの源泉を調べる。","調達から販売、サービスまで分析する。",20],
    ["four-p","4P","フォーピー","製品・価格・流通・販売促進の四要素。","製品、価格、流通、販促の選択が、狙う顧客に対して一貫しているか確認する。","何をいくらでどこでどう売るか。",18],
    ["crm","CRM","シーアールエム","顧客との関係を管理し維持・向上する考え方。","問い合わせや購買の履歴を部門間で共有し、継続した顧客対応につなげる。","購買履歴を活用して顧客対応を改善。",20],
    ["scm","SCM","エスシーエム","供給連鎖全体を管理・最適化する考え方。","需要や在庫の情報を取引先と合わせ、供給連鎖全体の欠品や過剰在庫を減らす。","調達・生産・物流の在庫を調整。",20]
  ]},
  {id: 'systems-law', title: 'システム戦略・法務', rows: [
    ["erp","ERP","イーアールピー","企業の経営資源や業務情報を統合管理する仕組み。","販売や在庫、会計などが共通データを使うことで二重入力や数字の食い違いを減らす。","販売と在庫と会計を連携。",20],
    ["bpr","BPR","ビーピーアール","業務プロセスを抜本的に再設計すること。","個々の手続の効率化に留まらず、業務の流れや役割を目的から組み直す。","紙の承認手続自体を見直す。",27],
    ["bpm","BPM","ビーピーエム","業務プロセスを継続的に管理・改善すること。","業務の流れを可視化し、実行結果を測定して継続的に改善する。","処理時間を測定して改善する。",27],
    ["rfi","RFI","アールエフアイ","情報提供依頼書。","調達の初期に市場の製品、技術、実績を調べ、要求の整理に使う。","導入候補の技術やサービスを調査する。",29],
    ["rfp","RFP","アールエフピー","提案依頼書。","調達側が要求事項と条件を示し、候補先から提案を受けて比較する。","要件を示して具体的な提案を求める。",29],
    ["copyright","著作権","","創作的な表現を保護する権利。","思想や感情の創作的な表現を保護し、アイデアそのものには及ばない。日本では原則として創作時に発生する。","教材の文章や図を無断転載しない。",13,"ip"],
    ["patent","特許権","","登録された発明を保護する権利。","技術的思想の創作である発明について出願し、審査を経て登録されると権利が発生する。","技術的な発明を保護する。",13,"ip"],
    ["trademark","商標権","","登録商標を指定商品・役務について保護する権利。","商品・サービスの出所を区別する目印を、指定商品・役務との関係で保護する。","サービス名やロゴ。",13,"ip"],
    ["trade-secret","営業秘密","","秘密管理性・有用性・非公知性を満たす情報。","秘密として管理され、有用かつ公然と知られていない情報が保護対象になる。","適切に秘密管理された製造ノウハウ。",13,"ip"],
    ["personal-data-law","個人情報保護法","","個人情報の適正な取扱いと個人の権利利益の保護を図る法律。","個人の権利利益を保護しつつ個人情報の有用性にも配慮し、事業者の適切な取扱いを求める。","利用者情報の取得目的や管理を考える。",14,"privacy"]
  ]},
  {id: 'management', title: 'マネジメント', rows: [
    ["waterfall","ウォーターフォールモデル","","工程を順に進める開発モデル。","工程の成果物を確認して次の工程へ進む。後工程で大きな変更が出ると手戻りが生じやすい。","要件定義から設計、実装、テストへ。",33],
    ["agile","アジャイル開発","","短い反復で開発と改善を進める手法。","小さな増分を届け、得られた反応を踏まえて次に作るものを見直す。","小さく作り利用者の反応を得る。",33],
    ["scrum","スクラム","","短いスプリントで価値を届けるための枠組み。","プロダクトバックログから作業を選び、1か月以下のスプリントで増分を作り、結果と進め方を振り返る。","2週間で予約画面の一部を使える状態にし、利用者と結果を確認する。",33,"scrum"],
    ["devops","DevOps","デブオプス","開発と運用が協力し継続的な提供・改善を進める考え方。","開発と運用が情報を共有し、自動化や監視を使って変更の提供と改善を続ける。","自動テストと配備を連携。",33],
    ["prototyping","プロトタイピング","","試作品を作って要件や使い勝手を確認する手法。","完成品の前に必要な部分だけを試作し、利用者の認識と要求のずれを早めに見つける。","画面の試作を操作する。",33],
    ["itil","ITIL","アイティル","ITサービス管理の実践知識をまとめた枠組み。","サービスの計画、提供、支援、改善に役立つ実践を組織の事情に合わせて採用する。","サービスの提供と改善に活用。",35],
    ["sla","SLA","エスエルエー","サービス提供者と利用者のサービス水準に関する合意。","提供時間や稼働率、問い合わせの応答時間などの目標と計測条件を合意する。","稼働率99.9%など。",35],
    ["slm","SLM","エスエルエム","サービス水準を管理・改善する活動。","合意したサービス水準を測定し、未達の原因や改善の必要性を見直す。","SLAの達成状況を監視する。",35],
    ["incident-management","インシデント管理","","サービスの正常な状態を速やかに回復する活動。","対応の優先度を決め、暫定回避策も使ってサービス停止の影響を抑える。","障害時に代替手段で復旧。",35],
    ["problem-management","問題管理","","インシデントの原因を調べ再発などを抑える活動。","繰り返す障害の原因や発生しうる原因を調べ、回避策や恒久対策を管理する。","繰り返す障害の根本原因を調査。",35],
    ["system-audit","システム監査","","情報システムを独立した立場から評価する活動。","証拠を集めて独立・客観的に評価し、発見事項や改善提案を報告する。","管理や安全性を検証する。",37],
    ["internal-control","内部統制","","組織の目的達成を合理的に保証するための仕組み。","業務の有効性や報告の信頼性などの目的に向け、組織の業務に統制を組み込む。","承認や記録を整備する。",37],
    ["segregation-of-duties","職務分掌","","業務や権限を分け相互牽制を働かせること。","実行、承認、記録などを適切に分け、一人で誤りや不正を隠しにくくする。","実装者と公開承認者を分ける。",37],
    ["rto","RTO","アールティーオー","障害後に復旧を目指す時間の目標。","障害や災害から、対象業務をどの程度の時間内に復旧させたいかを定める。","2時間以内に再開する。",8,"recovery"],
    ["rpo","RPO","アールピーオー","障害の発生前のどの時点までデータを戻せばよいかを定めた目標。","消失を許容できるデータ量を時間で考え、バックアップや複製の設計に使う。","障害の最大1時間前までの状態に戻せるよう、バックアップ間隔を決める。",8,"recovery"]
  ]},
  {id: 'technology-basics', title: 'テクノロジ・基礎理論と構成', rows: [
    ["binary","2進数","","0と1の二つの数字で表す位取り記数法。","右端から1、2、4、8のように重みが倍になる。1の位の重みを足すと値が分かる。","2進数の1010は、8と2を足した10進数の10。",39],
    ["logical-and","AND","論理積、アンド","二つの入力がともに真の場合だけ真になる論理演算。","二つの条件がどちらも真の場合にだけ結果を真にする。","利用者が従業員で、かつ閲覧権限がある場合に表示する。",39],
    ["logical-or","OR","論理和、オア","二つの入力のうち少なくとも一方が真なら真になる論理演算。","二つの入力が両方真の場合も真になる。排他的論理和との違いに注意する。","会員か紹介客なら受付対象とし、両方に該当する場合も受け付ける。",39],
    ["logical-not","NOT","否定、ノット","入力の真偽を反転する論理演算。","入力は一つで、真を偽に、偽を真に変える。","公開済みという条件を反転して、未公開の項目を探す。",39],
    ["xor","排他的論理和","","二つの入力の一方だけが真の場合に真になる論理演算。","どちらか片方だけが真のとき結果を真にする。両方が同じ値なら偽になる。","二つの選択肢の片方だけが選ばれていれば有効と判断する。",39],
    ["flowchart","フローチャート","","処理の流れを記号と矢印で表す図。","開始・終了、処理、判断などを表す記号を使い、順序や分岐を見渡せるようにする。","条件分岐で処理を選ぶ。",42],
    ["array","配列","","番号で要素を指定できるデータ構造。","番号を手がかりに要素を指定する。添字の起点や配列サイズの扱いは言語により異なる。","A、B、Cを並べ、添字がゼロから始まる場合は添字1でBを取り出す。",42],
    ["stack","スタック","","最後に入れた要素を最初に取り出すデータ構造。","最後に追加したものを最初に取り出す後入れ先出し方式で、処理を元に戻す操作などに使える。","操作履歴を積み、元に戻すときに直前の操作から取り出す。",42],
    ["queue","キュー","","最初に入れた要素を最初に取り出すデータ構造。","最初に追加したものを最初に取り出す先入れ先出し方式で、到着順の処理に使える。","先に受け付けた印刷ジョブから順に処理する。",42],
    ["binary-search","二分探索","","整列済みデータの探索範囲を半分ずつ狭める手法。","中央の値と目標を比べ、整列順を根拠に不要な半分を捨てる。整列が前提になる。","毎回残った範囲の中央を調べる。中央は値の平均ではなく位置で決める。",42],
    ["cpu","CPU","シーピーユー","命令を実行しコンピュータの処理を制御する装置。","命令を取り出し、解読し、演算やデータ移動などを実行する。","汎用的な処理を担当。",44],
    ["gpu","GPU","ジーピーユー","多数の演算を並列に行うことに適した装置。","同種の計算を大量に並列処理する構造で、画像処理や一部の数値計算に適する。","画像処理やAI計算。",44],
    ["ram","RAM","ラム","読み書き可能なメモリ。","読み書きできる作業用メモリとして使われる。一般的な主記憶のDRAMは電源を切ると内容を失う。","主記憶の一般的なRAMは電源を切ると内容が失われる。",44],
    ["rom","ROM","ロム","主に読み出しに用いる不揮発性メモリ。","読み出しを主用途とし、電源を切っても内容を保持する。書き換え可能な種類もある。","機器の起動用情報など。",44],
    ["cache","キャッシュメモリ","","頻繁に使うデータを高速に参照するための記憶装置。","よく参照する情報のコピーを高速な記憶領域に置き、低速な記憶装置へのアクセスを減らす。","CPUと主記憶の速度差を補う。",44],
    ["raid","RAID","レイド","複数の記憶装置を一つの論理装置として扱い、方式に応じて性能や耐障害性を高める技術。","方式ごとに速度と冗長性の特性が異なる。誤削除などに備えるバックアップは別に必要。","RAID 0は分散で高速化を狙うが冗長性はなく、RAID 1は同じ内容を複製する。",46],
    ["dual-system","デュアルシステム","","二系統で同じ処理を行い結果を照合する構成。","同じ処理結果を照合して誤りを検出する。異常時に継続できるかは構成による。","結果の不一致から異常を検知。",46],
    ["duplex-system","デュプレックスシステム","","主系と待機系を用意し障害時に切り替える構成。","普段は主系が処理し、故障時に待機系へ切り替えて処理を引き継ぐ。","待機系で業務を継続。",46],
    ["mtbf","MTBF","エムティービーエフ","故障から修復した後、次の故障まで稼働していた時間の平均。","修理可能な機器で、修復後から次の故障までのおおよその平均稼働時間を表す。","稼働時間が90時間と110時間なら、平均は100時間。",47],
    ["mttr","MTTR","エムティーティーアール","故障してから修復するまでにかかった時間の平均。","故障から修復までの平均時間。可用性の簡易見積りではMTBFとの比を使う。","修復に1時間と3時間かかった二件の平均は2時間。",47]
  ]},
  {id: 'technology-network', title: 'テクノロジ・通信とセキュリティ', rows: [
    ["saas","SaaS","サース","ネット経由で完成済みのソフトウェアを利用するサービス。","利用者は完成済みのソフトウェアを使い、基盤やアプリの運用は原則として提供者が担う。","社内にサーバーを設置せず、ブラウザから共有文書を編集する。",28],
    ["paas","PaaS","パース","アプリの開発・実行環境を提供するサービス。","利用者が載せるアプリに集中できるよう、実行環境や基盤の管理を提供者が担う。","実行環境の管理を提供者に任せる。",28],
    ["iaas","IaaS","イアース","サーバーやストレージなどのIT基盤を提供するサービス。","利用者は仮想サーバーなどを借り、OSやアプリの設定・管理を担うのが一般的。","利用者がOSなどを管理する。",28],
    ["virtualization","仮想化","","物理資源を論理的に分割・統合して利用する技術。","物理資源を抽象化し、複数の環境に割り当てたり、一つの論理資源としてまとめたりする。","1台の物理サーバーに複数の仮想マシン。",46],
    ["on-premises","オンプレミス","","組織が管理する拠点や設備でシステムを運用する形態。","設備の調達や保守、増強を組織側が管理する。運用形態の選択では費用と管理範囲を比較する。","社内のサーバールームに業務システムを設置し、自社で管理する。",28],
    ["rdb","RDB","アールディービー","データを表形式で管理し表同士の関係を利用するデータベース。","データを行と列の表として表し、キーを用いて表同士を結び付けて扱う。","メンバー表と投稿表。",56],
    ["sql","SQL","エスキューエル","関係データベースの検索・追加・更新・削除などに使う言語。","検索条件や求める結果を書き、データベースが実行手順を決める。表の作成や権限操作にも使える。","SELECTで取得する。",56],
    ["primary-key","主キー","","表の各行を一意に識別する項目または項目の組合せ。","値の重複を許さず、NULLも許さない。複数列の組で一意に識別する場合もある。","投稿ID。",56],
    ["foreign-key","外部キー","","他の表などのキーを参照し整合性を保つ項目。","参照先の主キーや一意キーに対応する値を使い、存在しない対象への参照を防ぐ。","投稿表のメンバーID。",56],
    ["normalization","正規化","","重複や更新時の不整合を減らすため表の構造を整理すること。","列同士の依存関係を整理し、必要に応じて表を分けることで追加・更新・削除時の不整合を減らす。","メンバー情報と投稿情報を分離。",56],
    ["tcp-ip","TCP/IP","ティーシーピー、アイピー","インターネットなどの通信に使うプロトコル群。","IPがパケットを宛先へ運び、TCPは必要に応じ再送や順序制御を行う。IP上の通信がすべてTCPとは限らない。","IPは配送、TCPは信頼性のある通信。",59],
    ["dns","DNS","ディーエヌエス","ドメイン名とIPアドレスなどを対応付ける仕組み。","名前を階層的に管理し、IPアドレスのほかメール配送先などのレコードも問い合わせられる。","相手の住所を調べる。",59],
    ["dhcp","DHCP","ディーエイチシーピー","IPアドレスなどの設定を端末に自動割当する仕組み。","端末の依頼に応じ、IPアドレス、既定のゲートウェイ、DNSサーバーなどを割り当てる。","自分の住所を割り当ててもらう。",59],
    ["http","HTTP","エイチティーティーピー","Webの情報を要求・応答する通信プロトコル。","クライアントがメソッドや対象を示して要求し、サーバーが状態コードと必要な内容を返す。","ブラウザがページを要求する。",59],
    ["vpn","VPN","ブイピーエヌ","公衆回線などに仮想的な専用ネットワークを構築する技術。","共有ネットワークを通っても論理的に分離された通信経路を作る。暗号化の有無は方式による。","インターネットVPNでは一般に暗号化を利用。",64],
    ["ransomware","ランサムウェア","","データの暗号化などで利用を妨げ金銭などを要求するマルウェア。","ファイルを使えなくするほか、窃取データの公開をほのめかして金銭を要求する手口もある。","隔離したバックアップなどで備える。",61],
    ["firewall","ファイアウォール","","規則に従って通信を許可・遮断する仕組み。","通信の経路上で、アドレスやポート、通信状態などを規則と照合して通過を判断する。","不要な通信を遮断する。",64],
    ["symmetric-encryption","共通鍵暗号方式","","暗号化と復号に同じ秘密の鍵を使う方式。","暗号化と復号に同じ秘密鍵を使うため高速だが、通信相手と安全に鍵を共有する必要がある。","高速だが鍵の安全な共有が必要。",64],
    ["public-key-encryption","公開鍵暗号方式","","異なる公開鍵と秘密鍵の対を用いる暗号方式。","暗号化で受信者の公開鍵を使い、対応する秘密鍵で復号する。署名とは用途と鍵の使い方が異なる。","受信者の公開鍵でデータを暗号化し、受信者だけが対応する秘密鍵で復号する。",64],
    ["digital-signature","デジタル署名","","署名者とデータの改ざんの有無を公開鍵で検証する技術。","署名者が秘密鍵で署名を作り、受信者が公開鍵で検証する。公開鍵と本人の対応も確認する必要がある。","電子文書に送信者が署名し、受信者が送信者の公開鍵で検証する。",64]
  ]}
];
const IT_PASSPORT_EXTRA_RELATIONS = [
  ["csr","internal-control","社会への責任を実践するには、法令順守や適正な業務の仕組みも重要。"],
  ["bcp","bcm","BCPは計画、BCMは計画を訓練・改善し続ける管理活動。"],
  ["bcp","rto","重要業務ごとの復旧時間目標を事業継続計画に定める。"],
  ["bcp","rpo","事業継続計画では、許容できるデータ損失も明確にする。"],
  ["ooda","pdca","OODAは変化に応じた意思決定、PDCAは計画に対する評価と改善に重点を置く。"],
  ["dx","bpr","デジタル技術を生かした変革では業務自体を再設計する場合がある。"],
  ["pareto-chart","abc-analysis","寄与度の高い項目を見つけ、重点的に管理する対象を選べる。"],
  ["cause-effect","pareto-chart","要因の候補を整理し、測定できる要因は発生数の多い順に評価する。"],
  ["histogram","scatter-plot","ヒストグラムは一変数の分布、散布図は二変数の関係を表す。"],
  ["balance-sheet","income-statement","貸借対照表は時点の財政状態、損益計算書は期間の経営成績を示す。"],
  ["income-statement","break-even","売上と費用の関係を分析し、利益がゼロになる販売水準を見積もる。"],
  ["roe","roa","ROEは自己資本、ROAは総資産を分母にする。"],
  ["roe","balance-sheet","自己資本は貸借対照表の数値などから把握する。"],
  ["ppm","swot","PPMは複数事業の配分、SWOTは内外の環境整理に使う。"],
  ["value-chain","scm","価値連鎖は付加価値を、供給連鎖管理は調達から供給までの全体最適を重視する。"],
  ["four-p","crm","顧客との関係から得た情報を、マーケティング施策の見直しに生かせる。"],
  ["crm","erp","CRMは顧客関係を、ERPは社内の経営資源と業務情報を中心に扱う。"],
  ["bpr","bpm","BPRは抜本的な再設計、BPMは業務プロセスを継続的に管理・改善する取り組み。"],
  ["rfi","rfp","RFIで情報を収集し、RFPで要求を示して提案を求める。"],
  ["copyright","patent","著作権は創作的表現、特許権は登録された発明を保護する。"],
  ["trademark","patent","商標権は商品等を区別する目印、特許権は発明を保護する。"],
  ["trade-secret","confidentiality","営業秘密の保護には情報の秘密管理が重要。"],
  ["personal-data-law","confidentiality","個人データを適切に扱うには、権限管理などの安全管理措置が関係する。"],
  ["waterfall","agile","工程順で進める方式と、小さな反復で変更に適応する方式の違いを整理する。"],
  ["agile","scrum","スクラムはアジャイルな開発に使われる枠組みの一つ。"],
  ["devops","agile","小さな変更を届ける開発を、運用との協力や自動化で支えられる。"],
  ["prototyping","waterfall","工程型の開発でも、要求を確認するために試作品を使う場合がある。"],
  ["itil","slm","サービス水準を合意・評価して改善する活動はサービスマネジメントに含まれる。"],
  ["sla","slm","SLAは合意、SLMは合意した水準を管理・改善する活動。"],
  ["incident-management","problem-management","インシデント管理は早期復旧、問題管理は原因や再発の抑制に重点を置く。"],
  ["system-audit","internal-control","監査では統制の設計や運用状況を独立した立場から評価する。"],
  ["segregation-of-duties","internal-control","申請・承認などを分けることは内部統制の一例。"],
  ["rto","rpo","RTOは復旧までの時間、RPOはデータを戻す時点の目標。"],
  ["binary","logical-and","真偽を1と0で表すと、ビットの論理演算として扱える。"],
  ["logical-and","logical-not","論理積は二つの入力、否定は一つの入力をとる。"],
  ["logical-or","xor","両方が真のとき、論理和は真、排他的論理和は偽。"],
  ["flowchart","binary-search","中央の値と目標を比較して探索範囲を更新する分岐を図示できる。"],
  ["array","binary-search","整列した配列では添字で中央の要素にアクセスできる。"],
  ["stack","queue","スタックは後入れ先出し、キューは先入れ先出し。"],
  ["cpu","gpu","CPUは汎用的な命令処理、GPUは多数の同種の演算の並列処理に適する。"],
  ["cpu","cache","キャッシュを使い、CPUが主記憶を待つ時間を減らす。"],
  ["ram","rom","RAMは主に作業用、ROMは保持しておく情報の読み出しに使われる。"],
  ["raid","availability","冗長性のあるRAIDは一部のディスク故障による停止を抑えられる。"],
  ["dual-system","duplex-system","デュアルは両系で処理して照合し、デュプレックスは主系と待機系で構成する。"],
  ["mtbf","mttr","稼働時間の長さと修復時間の短さの両方が稼働率に関係する。"],
  ["saas","paas","SaaSは完成したソフトウェア、PaaSはアプリを作って動かす環境を提供する。"],
  ["paas","iaas","PaaSは実行環境まで、IaaSは主に仮想サーバーなどの基盤を提供する。"],
  ["iaas","virtualization","仮想化は、物理機器の資源を複数の利用者に論理的に割り当てる手段。"],
  ["on-premises","iaas","オンプレミスでは組織が設備を管理し、IaaSでは基盤をサービスとして借りる。"],
  ["rdb","sql","SQLで表の検索や更新を行う。"],
  ["primary-key","foreign-key","主キーで行を識別し、外部キーを使って別の行との参照関係を維持する。"],
  ["normalization","rdb","正規化によって表の構造を整理し、重複や更新時の不整合を減らす。"],
  ["tcp-ip","http","HTTPはアプリケーション層の通信で、下位のIPなどと役割が異なる。"],
  ["dns","dhcp","DNSは名前解決を行い、DHCPは端末のネットワーク設定を割り当てる。"],
  ["dns","http","ブラウザは通常、HTTP要求先のドメイン名を事前に解決する。"],
  ["vpn","symmetric-encryption","暗号化する方式のVPNでは通信データの保護に共通鍵暗号を使う場合がある。"],
  ["ransomware","bcp","復旧できるバックアップや訓練を事業継続に組み込む。"],
  ["firewall","vpn","VPNで経路を作っても、許可すべき通信は規則で制御する。"],
  ["symmetric-encryption","public-key-encryption","共通鍵暗号は同じ秘密鍵、公開鍵暗号は対になった別の鍵を用いる。"],
  ["public-key-encryption","digital-signature","公開鍵で暗号化する用途と、公開鍵で署名を検証する用途は別。"]
];
const IT_PASSPORT_REFERENCE = 'https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf';
const IT_PASSPORT_SUPPLEMENTS = {
  finance: {label: '経済産業省 事業再編実務指針（利益指標の例）', url: 'https://www.meti.go.jp/press/2022/03/20230331008/20230331008.pdf'},
  recovery: {label: 'IPA 中小企業の情報セキュリティ対策ガイドライン 第4.0版', url: 'https://www.ipa.go.jp/security/guide/sme/ug65p90000019cbk-att/sme_guideline_v4.0.pdf'},
  ip: {label: '特許庁 知的財産権について', url: 'https://www.jpo.go.jp/system/patent/gaiyo/seidogaiyo/chizai02.html'},
  privacy: {label: '個人情報保護委員会 法令・ガイドライン等', url: 'https://www.ppc.go.jp/personalinfo/legal/'},
  scrum: {label: 'The Scrum Guide', url: 'https://scrumguides.org/scrum-guide.html'}
};

// Additional English expansions and preview-only narration options.
const IT_PASSPORT_PRONUNCIATION = {
  "csr": {english: "Corporate Social Responsibility", translation: "企業の社会的責任"},
  "bcp": {english: "Business Continuity Plan", translation: "事業継続計画", pauseAfter: [2]},
  "bcm": {english: "Business Continuity Management", translation: "事業継続マネジメント", pauseAfter: [2]},
  "ooda": {english: "Observe, Orient, Decide, Act", translation: "観察、状況判断、意思決定、行動", definition: "この四つを繰り返し、変化する状況に対応する方法です。"},
  "dx": {english: "Digital Transformation", translation: "デジタルトランスフォーメーション"},
  "roe": {english: "Return on Equity", translation: "自己資本利益率"},
  "roa": {english: "Return on Assets", translation: "総資産利益率"},
  "ppm": {english: "Product Portfolio Management", translation: "製品・事業ポートフォリオ管理"},
  "four-p": {english: "Product, Price, Place, Promotion", translation: "製品、価格、流通、販売促進", definition: "マーケティング施策を考える四つの要素です。"},
  "crm": {english: "Customer Relationship Management", translation: "顧客関係管理"},
  "scm": {english: "Supply Chain Management", translation: "供給連鎖管理"},
  "erp": {english: "Enterprise Resource Planning", translation: "企業資源計画"},
  "bpr": {english: "Business Process Reengineering", translation: "業務プロセスの抜本的な再設計", definition: "仕事の流れや役割を、目的から組み直すことです。", pauseAfter: [2]},
  "bpm": {english: "Business Process Management", translation: "業務プロセス管理", pauseAfter: [2]},
  "rfi": {english: "Request for Information", translation: "情報提供依頼書", definition: "調達の初期に候補先から製品や技術の情報を集めるために使います。", pauseAfter: [2]},
  "rfp": {english: "Request for Proposal", translation: "提案依頼書", definition: "調達の要件や条件を示し、候補先から具体的な提案を求めるために使います。", pauseAfter: [2]},
  "devops": {english: "Development, Operations", translation: "開発と運用"},
  "itil": {english: "Information Technology Infrastructure Library", translation: "ITサービス管理の実践知識体系", definition: "サービスの提供と改善に役立つ実践をまとめた枠組みです。", englishIntro: '名称の由来となった英語です'},
  "sla": {english: "Service Level Agreement", translation: "サービスレベル合意"},
  "slm": {english: "Service Level Management", translation: "サービスレベル管理"},
  "rto": {english: "Recovery Time Objective", translation: "目標復旧時間", pauseAfter: [1,2]},
  "rpo": {english: "Recovery Point Objective", translation: "目標復旧時点", pauseAfter: [1,2]},
  "xor": {english: "Exclusive OR", translation: "排他的論理和", abbreviation: "XOR", spokenAbbreviation: "エックスオア"},
  "cpu": {english: "Central Processing Unit", translation: "中央処理装置"},
  "gpu": {english: "Graphics Processing Unit", translation: "画像処理装置"},
  "ram": {english: "Random Access Memory", translation: "ランダムアクセスメモリ", definition: "読み書きできる作業用メモリです。一般的な主記憶用のラムは、電源を切ると内容を失います。", pauseAfter: [2]},
  "rom": {english: "Read-Only Memory", translation: "読み出し専用メモリ", definition: "主に読み出しに使い、電源を切っても内容を保持します。", pauseAfter: [1]},
  "raid": {english: "Redundant Array of Independent Disks", translation: "独立したディスクの冗長配列", definition: "複数の記憶装置を一つとして扱う技術です。方式によって性能や耐障害性が変わり、レイドゼロには冗長性がありません。"},
  "mtbf": {english: "Mean Time Between Failures", translation: "平均故障間動作時間", pauseAfter: [2]},
  "mttr": {english: "Mean Time To Repair", translation: "平均修復時間", pauseAfter: [2]},
  "saas": {english: "Software as a Service", translation: "ソフトウェアをサービスとして提供", pauseAfter: [1]},
  "paas": {english: "Platform as a Service", translation: "実行基盤をサービスとして提供", pauseAfter: [1]},
  "iaas": {english: "Infrastructure as a Service", translation: "IT基盤をサービスとして提供", pauseAfter: [1]},
  "rdb": {english: "Relational Database", translation: "関係データベース"},
  "sql": {english: "Structured Query Language", translation: "構造化問い合わせ言語"},
  "tcp-ip": {english: "Transmission Control Protocol / Internet Protocol", translation: "伝送制御プロトコル、インターネットプロトコル"},
  "dns": {english: "Domain Name System", translation: "ドメイン名システム"},
  "dhcp": {english: "Dynamic Host Configuration Protocol", translation: "動的ホスト構成プロトコル", definition: "アイピーアドレスなどのネットワーク設定を端末に自動で割り当てる仕組みです。"},
  "http": {english: "Hypertext Transfer Protocol", translation: "ハイパーテキスト転送プロトコル"},
  "vpn": {english: "Virtual Private Network", translation: "仮想専用ネットワーク"},
  "mfa": {english: "Multi-factor Authentication", translation: "多要素認証", abbreviation: "MFA", spokenAbbreviation: "エムエフエー"},
};

const IT_PASSPORT_MATERIAL = (() => {
  const categories = ['経営戦略', 'プロジェクトマネジメント', '情報セキュリティ'];
  const chapters = [
    {id: 'strategy', title: '経営戦略'},
    {id: 'project', title: 'プロジェクトマネジメント'},
    {id: 'security', title: '情報セキュリティ'}
  ];
  const groups = [
    [
      ['kpi', 'KPI', 'Key Performance Indicator', '重要業績評価指標', '目標達成に向けた進捗や成果を測定する指標。', '売上目標に向けて、月間商談件数や契約率を測定する。'],
      ['kgi', 'KGI', 'Key Goal Indicator', '重要目標達成指標', '最終目標を達成できたかを数値で判定する指標。', '年度末に年間売上が1億円に達したか確認する。'],
      ['csf', 'CSF', 'Critical Success Factors', '重要成功要因', '目標を達成するうえで特に重要な成功の条件。', '契約を伸ばすため、商談で顧客の課題を把握できることを重視する。'],
      ['swot', 'SWOT分析', 'Strength, Weakness, Opportunity, Threat', '', '内部の強み・弱みと、外部の機会・脅威を整理して戦略を考える手法。', '技術力の高さを強み、競合の参入を脅威として整理する。'],
      ['pdca', 'PDCA', 'Plan–Do–Check–Act', '', '計画、実行、評価、改善を繰り返して仕事の質を高める方法。', '対応時間の短縮策を試し、記録を確認して次の手順を見直す。']
    ],
    [
      ['wbs', 'WBS', 'Work Breakdown Structure', '作業分解構成図', 'プロジェクトの作業範囲を、管理できる大きさに階層分解したもの。', 'サイト制作を設計・実装・テストに分け、さらに個別の作業に分解する。'],
      ['gantt', 'ガントチャート', 'Gantt chart', '', '各作業の開始・終了時期を、時間軸上の横棒で示した計画表。', '設計と実装の期間を横棒で並べ、重なる期間を確認する。'],
      ['critical-path', 'クリティカルパス', 'Critical path', '', '依存関係のある作業経路のうち、所要時間が最長で全体の最短完了時期を決める経路。', '要件確定から実装、総合テストへと続く経路に余裕がなければ、実装の遅れが完了日に響く。'],
      ['qcd', 'QCD', 'Quality, Cost, Delivery', '品質・コスト・納期', '品質、予算、納期の三つの観点から仕事や成果物を管理する考え方。', '納期を早める案について、費用の増加と品質への影響も確認する。'],
      ['stakeholder', 'ステークホルダー', 'Stakeholder', '利害関係者', 'プロジェクトに影響を与えたり、その成果から影響を受けたりする個人や組織。', '業務システムの刷新で、利用部門、発注者、運用担当者の要望を整理する。']
    ],
    [
      ['confidentiality', '機密性', 'Confidentiality', '', '許可された人やシステムだけが情報にアクセスできる性質。', '人事情報の閲覧権限を担当者だけに付与する。'],
      ['integrity', '完全性', 'Integrity', '', '情報の正確さと完全さが保たれ、不正な変更や欠落から守られている性質。', '取引記録の変更権限を制限し、記録の改変を検知する。'],
      ['availability', '可用性', 'Availability', '', '許可された利用者が必要なときに情報やシステムを利用できる性質。', '予備サーバーを用意し、本番機が故障したときにもサービスを復旧できるようにする。'],
      ['mfa', '多要素認証', 'Multi-factor authentication', '', '知識・所持・生体のうち、異なる種類の認証要素を二つ以上使って本人確認する方法。', 'パスワードに加え、登録したセキュリティキーの所持を確認する。'],
      ['phishing', 'フィッシング', 'Phishing', '', '信頼できる組織などを装い、利用者をだまして認証情報や個人情報を取得しようとする手口。', '金融機関を装うメッセージで、偽サイトへ誘導してログイン情報の入力を求める。']
    ]
  ];
  const englishExpansions = new Set(['kpi', 'kgi', 'csf', 'swot', 'pdca', 'wbs', 'qcd']);
  const separateEnglishWords = new Set(['swot', 'pdca', 'qcd']);
  const terms = groups.flatMap((rows, index) => rows.map(([id, name, english, translation, definition, example]) => ({
    id, name, english, translation, definition, example, category: categories[index], chapterId: chapters[index].id,
    englishDisplay: englishExpansions.has(id) ? 'expansion' : 'hidden',
    ...(englishExpansions.has(id) ? {pronunciationPreview: 'commute-media/' + id + '-pronunciation.mp3'} : {}),
    ...(separateEnglishWords.has(id) ? {previewWordPauses: true} : {}),
    ...(id === 'swot' ? {searchAliases: ['SWOT analysis']} : {})
  })));
  const spokenNames = {
    kpi: 'ケーピーアイ', kgi: 'ケージーアイ', csf: 'シーエスエフ', swot: 'スウォット分析',
    pdca: 'ピーディーシーエー', wbs: 'ダブリュービーエス', qcd: 'キューシーディー',
    confidentiality: 'きみつせい', integrity: 'かんぜんせい', availability: 'かようせい',
    mfa: 'たようそにんしょう'
  };
  for (const term of terms) {
    if (spokenNames[term.id]) term.narration = {name: spokenNames[term.id]};
  }
  Object.assign(terms[0], {
    abbreviation: 'KPI', reading: 'ケーピーアイ',
    wordParts: [['Key', '重要な'], ['Performance', '業績・成果'], ['Indicator', '指標']],
    purpose: '最終結果が出る前に、目標に向けて計画どおり進んでいるかを確かめ、次に何を改善するか判断するために使う。',
    mechanism: 'まず最終目標を決め、達成に影響する活動や途中成果を選ぶ。次に、計算方法・目標値・確認頻度を決める。目標との差が出たら理由を調べ、打ち手を見直す。',
    example: '年間売上1億円を目標に、月間の有効商談件数と契約率を追う。商談件数は計画どおりなのに契約率が下がったら、商談を増やす前に、失注理由や提案内容を確認する。',
    measurementPitfall: 'メールの送信件数は数えやすいが、送信が増えても有効な商談につながらなければ、売上目標への進み具合は分かりにくい。目標とつながりがあり、数字を見た後に何を変えるか判断できる指標を選ぶ。',
    comparisons: [
      {termId: 'kgi', text: 'KGIは最終結果を見る指標。この例では年間売上で、1億円がその目標値。KPIは途中の進み具合を見る指標で、月間の有効商談件数や契約率が当てはまる。'},
      {termId: 'csf', text: 'CSFは成功に欠かせない条件。KPIは活動や成果を数値で追う指標。'}
    ],
    diagram: {src: 'materials/kpi.svg', alt: '年間売上というKGIに向け、月間商談件数と契約率を別々のKPIとして測る。'}
  });
  terms.find(term => term.id === 'qcd').sources = [
    {label: '厚生労働省 ものづくりマイスター事業 QCD資料', url: 'https://monozukuri-meister.mhlw.go.jp/mm/export/sites/default/contents/.content/gallery-download/H28/H28saposte/03-1_qcd.pdf'}
  ];
  for (const {id: chapterId, title, rows} of IT_PASSPORT_EXPANSION) {
    chapters.push({id: chapterId, title});
    categories.push(title);
    for (const [id, name, reading, definition, mechanism, example, page, supplemental] of rows) {
      const sources = [{
        label: 'IPA ITパスポート試験シラバス Ver.6.5（関連箇所・PDF ' + page + 'ページ）',
        url: IT_PASSPORT_REFERENCE + '#page=' + page
      }];
      if (supplemental) sources.push(IT_PASSPORT_SUPPLEMENTS[supplemental]);
      terms.push({
        id, name, category: title, chapterId, definition, mechanism, example, sources,
        updatedAt: '2026-11-24',
        ...(['finance', 'recovery'].includes(supplemental) ? {
          syllabusNote: '補足用語。IPAシラバス Ver.6.5の関連項目を理解するために収録しています。この略称は同シラバスに明記されていません。'
        } : {}),
        ...(reading ? {reading, narration: {name: reading}} : {}),
        ...(id === 'digital-signature' ? {reading: 'ディジタル署名とも表記'} : {})
      });
    }
  }
  for (const term of terms) {
    const preview = IT_PASSPORT_PRONUNCIATION[term.id];
    if (!preview) continue;
    const {english, translation, abbreviation, ...narration} = preview;
    Object.assign(term, {
      english, translation, englishDisplay: 'expansion',
      ...(abbreviation ? {abbreviation} : {}),
      pronunciationPreview: 'commute-media/' + term.id + '-pronunciation.mp3',
      previewNarration: narration
    });
  }
  const relations = [
    ['kpi', 'kgi', '目標と指標', 'KGIで最終結果を、KPIで途中の進捗を追う。'],
    ['kpi', 'csf', '成功要因', '成功要因を踏まえて、観測する指標を選ぶ。'],
    ['pdca', 'kpi', '評価', '評価の段階で指標の推移を確認する。'],
    ['wbs', 'gantt', '計画', '分解した作業に開始日・終了日を割り当てる。'],
    ['gantt', 'critical-path', '日程', '作業の依存関係と日程を合わせて確認する。'],
    ['confidentiality', 'integrity', '比較', 'アクセスの制限と、情報の正確さの維持は異なる観点。'],
    ['integrity', 'availability', '比較', '情報の正確さと、必要なときに使えることは異なる観点。'],
    ['mfa', 'confidentiality', '対策', '認証を強化して、許可されていないアクセスを抑える。'],
    ...IT_PASSPORT_EXTRA_RELATIONS.map(([a, b, label]) => [a, b, '関連', label])
  ].map(([a, b, kind, label]) => ({a, b, kind, label, basis: [a, b]}));
  return {
    id: 'it-passport', title: 'ITパスポート', categories, chapters, terms, relations,
    quiz: {prioritizeRelated: true},
    commute: {manifest: () => IT_PASSPORT_AUDIO},
    updatedAt: '2026-11-24',
    sources: [
      {label: 'IPA ITパスポート試験シラバス Ver.6.5', url: 'https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf'},
      {label: 'NIST セキュリティ用語集（情報セキュリティの章）', url: 'https://www.nist.gov/itl/smallbusinesscyber/training/glossary'}
    ]
  };
})();

// 新しい教材はここへ登録します。画面は選択された教材を共通の形式で読みます。
const MATERIALS = [AI_DICTIONARY_MATERIAL, IT_PASSPORT_MATERIAL];
