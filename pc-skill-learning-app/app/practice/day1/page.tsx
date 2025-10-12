// "use client" は、このコンポーネントがクライアントサイドで動作することを示すNext.jsの宣言です。
// これにより、useStateやuseEffectのようなReactフックがブラウザ上で使えるようになります。
"use client"

// 必要なモジュールやコンポーネントをインポート（読み込み）します。
import { useEffect, useState } from "react" // Reactから基本的なフックをインポート
import { useRouter } from "next/navigation" // Next.jsからページ遷移を管理するフックをインポート
import { Card, CardContent } from "@/components/ui/card" // UIコンポーネント（カード）をインポート
import { Button } from "@/components/ui/button" // UIコンポーネント（ボタン）をインポート

// PracticePageという名前のReactコンポーネント（ページの本体）を定義します。
export default function PracticePage() {
  // --- State（状態）の定義 ---
  // stateは、コンポーネントが持つ「データ」のことで、このデータが変わると画面が自動的に再描画されます。

  // ユーザー名を保存するためのstate。初期値は空文字列""。
  const [userName, setUserName] = useState("")

  // ユーザーがクリップボード履歴（Windows + Vなど）を使用したかどうかを記録するstate。
  // 初期値はfalse（まだ使っていない）。これがtrueになると完了ボタンが押せるようになります。
  const [hasUsedClipboard, setHasUsedClipboard] = useState(false)

  // テキストがコピーされたかどうかを記録するstate。
  // 初期値はfalse（まだコピーしていない）。ボタンの表示を「コピー」から「コピーしました！」に変えるために使います。
  const [textCopied, setTextCopied] = useState(false)

  // useRouterフックを呼び出して、ページ遷移を操作するためのrouterオブジェクトを取得します。
  const router = useRouter()

  // --- useEffectフック ---
  // useEffectは、コンポーネントが画面に表示された後（マウント時）や、
  // 特定のstateが更新された後に特定の処理を実行するためのフックです。
  useEffect(() => {
    // --- ページ読み込み時の初期設定 ---

    // 1. sessionStorageからユーザー名を取得します。
    // sessionStorageは、ブラウザタブを閉じるまでデータを一時的に保存する場所です。
    const storedName = sessionStorage.getItem("userName")

    // 2. ユーザー名が保存されていなかった場合...
    if (!storedName) {
      // トップページ（"/"）に強制的にリダイレクトします。
      // これにより、名前を入力していないユーザーが直接このページにアクセスするのを防ぎます。
      router.push("/")
    } else {
      // ユーザー名が保存されていた場合は、userName stateにセットして画面に表示します。
      setUserName(storedName)
    }

    // --- キーボード操作の監視 ---

    // 3. キーが押されたときに実行される関数を定義します。
    const handleKeyDown = (e: KeyboardEvent) => {
      // 押されたキーが 'v' で、かつ 'Meta'キー(Windowsキー or MacのCommandキー) または 'Ctrl'キーが同時に押された場合...
      // ※ MacのCommand + V と Windowsの Ctrl + V / Win + V の両方に対応するための条件分岐です。
      if (e.key === "v" && (e.metaKey || e.ctrlKey)) {
        // hasUsedClipboard stateをtrueに更新します。
        // これがこのページのクリア条件です。
        setHasUsedClipboard(true)
      }
    }

    // 4. windowオブジェクトにキーボードイベントのリスナーを追加します。
    // これにより、このページのどこでキーを押してもhandleKeyDown関数が実行されるようになります。
    window.addEventListener("keydown", handleKeyDown)

    // 5. クリーンアップ関数を返します。
    // この関数は、コンポーネントが画面から消えるとき（アンマウント時）に実行されます。
    // イベントリスナーを削除することで、メモリリーク（不要なメモリを消費し続ける問題）を防ぎます。
    return () => window.removeEventListener("keydown", handleKeyDown)

    // 第2引数の配列 [router] は、このuseEffectが依存している値を指定します。
    // ここではrouterが変更された場合に再実行されますが、通常は初回レンダリング時に一度だけ実行されると考えてOKです。
  }, [router])

  // --- イベントハンドラ（ユーザーの操作に対応する関数） ---

  // 「コピー」ボタンがクリックされたときに実行される非同期関数
  const handleCopyText = async () => {
    // クリップボードにコピーするテキストを定義します。 `\n` は改行を意味します。
    const textToCopy = "おはようございます\nこんにちは\nこんばんは"
    try {
      // ブラウザのClipboard APIを使って、テキストをクリップボードに書き込みます。
      // await は非同期処理が終わるまで待つためのキーワードです。
      await navigator.clipboard.writeText(textToCopy)
      // コピーが成功したら、textCopied stateをtrueに更新します。
      setTextCopied(true)
    } catch (err) {
      // コピーに失敗した場合（例えば、ブラウザが対応していないなど）、コンソールにエラーメッセージを表示します。
      console.error("Failed to copy text:", err)
    }
  }

  // 「できた！✓」ボタンがクリックされたときに実行される関数
  const handleComplete = () => {
    // 完了ページ（"/complete?from=practice"）に遷移します。
    router.push("/complete?from=practice")
  }

  // --- レンダリングの制御 ---

  // ユーザー名がまだ読み込まれていない場合（最初のレンダリング時など）は、
  // 何も表示しない（nullを返す）ことで、リダイレクト中の画面のチラつきを防ぎます。
  if (!userName) {
    return null
  }

  // --- JSX（画面の見た目を定義する部分） ---
  // HTMLに似た構文で、画面に何を表示するかを記述します。
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100">
      {/* ヘッダー部分 */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-orange-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-16 h-12 flex items-center justify-center">
              <img src="/shift-logo.png" alt="Shift Logo" className="w-full h-full object-contain" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              今日のパソコン知識！
            </h1>
          </div>
          {/* ユーザー名表示部分 */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-300 to-amber-400 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-md">
              {/* stateに保存したユーザー名の最初の1文字を大文字で表示 */}
              {userName.charAt(0).toUpperCase()}
            </div>
            {/* stateに保存したユーザー名を表示 */}
            <span className="text-sm font-medium text-gray-700">{userName}</span>
          </div>
        </div>
      </header>

      {/* 前のページに戻るボタン */}
      <div className="max-w-7xl mx-auto px-6 mt-4">
        <Button
          onClick={() => router.push('/video?from=practice')}
          className="h-10 px-6 text-base font-bold bg-gradient-to-r from-orange-300 to-amber-400 text-white rounded-lg shadow-md hover:from-orange-400 hover:to-amber-500 transition-all duration-200"
        >
          ← 前のページに戻る
        </Button>
      </div>

      {/* メインコンテンツ部分 */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <Card className="shadow-2xl border-0 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
          <CardContent className="p-10 space-y-8">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-400 to-amber-500 rounded-2xl shadow-lg mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-800">実践してみよう！</h2>
              <p className="text-base text-muted-foreground">学んだスキルを実際に試してみましょう</p>
            </div>

            {/* ステップ1とステップ2が入るボックス */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 border-2 border-orange-200 rounded-2xl p-8 space-y-6">
              {/* ステップ1：コピー */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-orange-900 flex items-center gap-2">
                  <span className="flex items-center justify-center w-8 h-8 bg-orange-500 text-white rounded-full text-sm font-bold">1</span>
                  下の文章をコピーしよう
                </h3>
                <div className="pl-10 space-y-3">
                  <p className="text-gray-700 leading-relaxed">下のボックス内の文章を選択して、コピーしてください。</p>
                  <div className="bg-white border-2 border-orange-300 rounded-xl p-6 space-y-2 relative">
                    <p className="text-gray-800 leading-relaxed font-medium">おはようございます</p>
                    <p className="text-gray-800 leading-relaxed font-medium">こんにちは</p>
                    <p className="text-gray-800 leading-relaxed font-medium">こんばんは</p>
                    <Button
                      onClick={handleCopyText} // クリックされたらhandleCopyText関数を実行
                      variant="outline"
                      size="sm"
                      className="absolute top-3 right-3 border-orange-300 hover:bg-orange-50 bg-transparent"
                    >
                      {/* 三項演算子: textCopiedがtrueなら「コピーしました！」、falseなら「コピー」と表示 */}
                      {textCopied ? "コピーしました！" : "コピー"}
                    </Button>
                  </div>
                </div>
              </div>

              {/* ステップ2：ペースト */}
              <div className="border-t border-orange-200 pt-6 space-y-4">
                <h3 className="text-xl font-bold text-orange-900 flex items-center gap-2">
                  <span className="flex items-center justify-center w-8 h-8 bg-orange-500 text-white rounded-full text-sm font-bold">2</span>
                  Windows + V を押してペーストしてみよう！
                </h3>
                <div className="pl-10 space-y-3">
                  <p className="text-gray-700 leading-relaxed">
                    キーボードで{" "}
                    <kbd className="px-3 py-1.5 bg-white border-2 border-orange-300 rounded-lg shadow-sm font-mono text-sm font-bold">Windows</kbd>{" "}
                    +{" "}
                    <kbd className="px-3 py-1.5 bg-white border-2 border-orange-300 rounded-lg shadow-sm font-mono text-sm font-bold">V</kbd>{" "}
                    を押してください。
                  </p>
                  <p className="text-gray-700 leading-relaxed">クリップボード履歴が表示されます！</p>
                  
                  {/* 条件付きレンダリング: hasUsedClipboardがtrueの場合のみ、この中の<div>...</div>が表示される */}
                  {hasUsedClipboard && (
                    <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4 animate-in fade-in slide-in-from-top-2 duration-500">
                      <p className="text-green-800 font-semibold flex items-center gap-2">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        成功！クリップボードからペーストしました！
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ヒントボックス */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-blue-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-blue-900">ヒント</p>
                  <p className="text-sm text-blue-800">
                    Windows + V を押すと、過去にコピーした内容の履歴が表示されます。便利な機能なので、ぜひ覚えておきましょう！
                  </p>
                </div>
              </div>
            </div>

            {/* 完了ボタン */}
            <Button
              onClick={handleComplete} // クリックされたらhandleComplete関数を実行
              disabled={!hasUsedClipboard} // hasUsedClipboardがfalseの間はボタンを無効化（クリックできなくする）
              // hasUsedClipboardの値によって、ボタンの見た目（className）を動的に変更する
              className={`w-full h-16 text-xl font-bold shadow-lg transition-all duration-200 ${
                hasUsedClipboard
                  ? "bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 hover:shadow-xl" // trueの時のスタイル
                  : "bg-gray-300 text-gray-500 cursor-not-allowed" // falseの時のスタイル
              }`}
            >
              {/* hasUsedClipboardの値によって、ボタンのテキストを動的に変更する */}
              {hasUsedClipboard ? "できた！✓" : "Windows + V を押してください"}
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}