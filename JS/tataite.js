$(function () {
  const hands = ["✊", "✌️", "🖐"];
  let winner = null; // "user" | "pc" | null
  let timeoutId = null; // タイマーID

  // --- じゃんけん ---
  $(".janken-btn").on("click", function () {
    const userHand = $(this).text();
    const pcHand = hands[Math.floor(Math.random() * 3)];

    $("#user-hand .emoji").text(userHand);
    $("#pc-hand .emoji").text(pcHand);

    let result = "";
    let resultClass = "";

    if (userHand === pcHand) {
      result = "あいこで～";
      resultClass = "draw";
      winner = null;
    } else if (
      (userHand === "✊" && pcHand === "✌️") ||
      (userHand === "✌️" && pcHand === "🖐") ||
      (userHand === "🖐" && pcHand === "✊")
    ) {
      result = "あなたの勝ち！";
      resultClass = "win";
      winner = "user";
      showBattlePhase();
    } else {
      result = "あなたの負け…";
      resultClass = "lose";
      winner = "pc";
      showBattlePhase();
    }

    $("#janken-result")
      .removeClass("win lose draw")
      .text(result)
      .addClass(resultClass);
  });


  // --- 叩く／防ぐ フェーズ表示（2秒の時間切れ含む） ---
  function showBattlePhase() {
    if (!winner) return;

    // 表示 & 初期表示
    // $("#battle").removeClass("hidden");
    $("#finalResult").text(""); // まだ結果は出さない

    // 前のタイマーはクリア
    clearTimeout(timeoutId);

    // 2秒後に時間切れ判定を行う（タイマー内でDOM更新する）
    timeoutId = setTimeout(function() {
      let message = "";
      let resultClass = "";

      if (winner === "user") {
        // プレイヤーが勝っていて、叩かなかった → CPUに防がれた
        message = "CPU が防いだ！（時間切れ）";
        resultClass = "draw";
      } else {
        // プレイヤーが負けていて、防がなかった → あなたの負け
        message = "CPU が叩いた…あなたの負け";
        resultClass = "lose";
      }

      $("#finalResult")
        .text(message)
        .removeClass("win lose draw")
        .addClass(resultClass);

      finishGame();

    }, 2000);
  }


  // --- 「叩く！」ボタン処理 ---
  $("#attackBtn").on("click", function() {
    if (!winner) return;

    clearTimeout(timeoutId); // タイマー止める

    let message = "";
    let resultClass = "";

    if (winner === "user") {
      message = "あなたの攻撃成功！";
      resultClass = "win";
    } else {
      // winner === "pc" の場合、CPU が攻撃している状況でプレイヤーが attack を押すのは想定外だが処理は入れる
      message = "CPU に叩かれた…あなたの負け";
      resultClass = "lose";
    }

    $("#finalResult")
      .text(message)
      .removeClass("win lose draw")
      .addClass(resultClass);

    finishGame();
  });


  // --- 「防ぐ！」ボタン処理 ---
  $("#defendBtn").on("click", function() {
    if (!winner) return;

    clearTimeout(timeoutId); // タイマー止める

    let message = "";
    let resultClass = "";

    if (winner === "pc") {
      // CPU が攻撃側、プレイヤーが防いだ
      message = "あなたは防いだ！";
      resultClass = "draw";
    } else {
      // プレイヤーが勝っている状況で防ぐボタンを押した場合（不要だが扱う）
      message = "防ぐ必要ないよ！";
      resultClass = "draw";
    }

    $("#finalResult")
      .text(message)
      .removeClass("win lose draw")
      .addClass(resultClass);

    finishGame();
  });


  // --- ゲーム終了後の共通処理 ---
  function finishGame() {
    // バトルボタンは無効化して繰り返し押せないようにする
    $("#attackBtn, #defendBtn").prop("disabled", true);
  }

  // --- リセット処理（必須：元に戻す） ---
$("#reset-btn").on("click", function() {

  clearTimeout(timeoutId);
  winner = null;

  $(".emoji").text("");
  $("#janken-result").text("").removeClass("win lose draw");
  $("#finalResult").text("").removeClass("win lose draw");
  $("#attackBtn, #defendBtn").prop("disabled", false);
});

  // --- タイトルに戻る ---
  $("#backToMenu").on("click", function() {
    window.location.href = "../index.html";
  });
});
