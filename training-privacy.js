// Participation choices are illustrative; no actual programme or platform is connected.
const trainingPrivacyText = {
 ja:{heading:'参加方法とプライバシー',intro:'将来のオンライン講座では、参加方法を選べるようにする案です。選択はこのページを開いている間だけ保たれ、申込や情報の保存・送信は行われません。',choose:'参加方法のイメージを選ぶ',none:'選択しない',options:[
 {id:'watch',label:'一般向けの動画を見る',detail:'自分のペースで視聴する方法の案です。参加者同士に名前や映像を見せる必要のない形式を想定しています。'},
 {id:'group',label:'カメラ・マイクをオフにして参加',detail:'表示名を選べるグループ講座の案です。表示名や、チャットに書いた内容は他の参加者や講師に見える場合があります。'},
 {id:'private',label:'講師に非公開で質問する',detail:'質問を講師にのみ送る方法の案です。講師や運営担当者が質問を確認する場合があります。他の参加者に公開しない方法を検討します。'},
 {id:'individual',label:'個別相談を希望する',detail:'相談員と１対１で話す方法の案です。対応する相談員には、共有した内容が伝わります。'}],recording:'録画しないことを基本方針として検討しています。実施前に、視聴方法・録画や保存の有無、誰が情報を見られるかをお知らせします。',caveat:'匿名が保証されるものではありません。利用するサービスやアカウントによっては、メールアドレス、プロフィール、接続情報などがサービス提供者や運営者に見える場合があります。個別の相談では、適切な支援に必要な情報を確認する場合があります。'} ,
 en:{heading:'Participation and privacy',intro:'These are possible ways to join a future online programme. Your choice stays only while this page is open; no registration or information is saved or sent.',choose:'Explore a participation option',none:'No choice selected',options:[
 {id:'watch',label:'Watch general information',detail:'A possible self-paced format that would not require showing your name or video to other participants.'},
 {id:'group',label:'Join with camera and microphone off',detail:'A possible group session with a chosen display name. Your display name and anything you post in group chat may be visible to the facilitator and other participants.'},
 {id:'private',label:'Ask the facilitator privately',detail:'A proposed way to send a question privately. The facilitator or programme staff could see your question; it would not be shared with the group under the proposed design.'},
 {id:'individual',label:'Request a one-to-one conversation',detail:'A possible private conversation. The support person would see whatever you choose to share with them.'}],recording:'No participant recording is proposed as the default. Before any service begins, the provider should explain viewing, recording, storage and who can see information.',caveat:'Anonymity cannot be guaranteed. Depending on the service or account, an email address, profile or connection information may be visible to the platform or organisers. Individual support may require some information to provide appropriate help.'},
 pt:{heading:'Participação e privacidade',intro:'Estas são opções para um possível programa on-line futuro. A escolha fica apenas enquanto esta página estiver aberta; não há inscrição, armazenamento nem envio de informações.',choose:'Conheça uma forma de participar',none:'Nenhuma opção selecionada',options:[
 {id:'watch',label:'Assistir a informações gerais',detail:'Uma possível opção para assistir no seu ritmo, sem precisar mostrar seu nome ou vídeo a outras pessoas participantes.'},
 {id:'group',label:'Participar com câmera e microfone desligados',detail:'Uma possível atividade em grupo com nome de exibição escolhido. Esse nome e o que você escrever no chat do grupo podem ser vistos por participantes e facilitador.'},
 {id:'private',label:'Fazer uma pergunta privada ao facilitador',detail:'Uma forma proposta de enviar uma pergunta em particular. O facilitador ou a equipe poderia vê-la; a proposta é não compartilhá-la com o grupo.'},
 {id:'individual',label:'Solicitar uma conversa individual',detail:'Uma possível conversa individual. A pessoa de apoio veria o que você escolher compartilhar.'}],recording:'A proposta é não gravar participantes por padrão. Antes de iniciar o serviço, o responsável deverá explicar visualização, gravação, armazenamento e quem pode ver as informações.',caveat:'O anonimato não pode ser garantido. Conforme o serviço ou a conta, e-mail, perfil ou informações de conexão podem ser visíveis à plataforma ou à organização. O apoio individual pode exigir algumas informações para ser adequado.'},
 zh:{heading:'参与方式与隐私',intro:'以下是未来线上项目可能提供的方式。选择仅在本页面打开期间保留，不会报名、保存或发送信息。',choose:'了解参与方式',none:'暂不选择',options:[
 {id:'watch',label:'观看一般信息',detail:'设想可按自己的节奏观看，无须向其他参与者显示姓名或画面。'},
 {id:'group',label:'关闭摄像头和麦克风参加',detail:'设想可选择显示名称参加小组课程。主持人和其他参与者可能看到您的显示名称及群聊内容。'},
 {id:'private',label:'私下向主持人提问',detail:'设想可私下发送问题。主持人或项目工作人员可能看到问题；按构想不会与小组其他人分享。'},
 {id:'individual',label:'希望一对一咨询',detail:'设想可进行一对一交流。咨询人员会看到您选择分享的内容。'}],recording:'建议默认不录制参与者。服务开始前，提供方应说明观看、录制、保存方式以及谁可以看到信息。',caveat:'无法保证匿名。根据使用的服务或账号，平台或组织方可能看到电子邮件地址、个人资料或连接信息。个别支持可能需要一些信息，以便提供适当帮助。'},
 vi:{heading:'Tham gia và quyền riêng tư',intro:'Đây là các cách có thể tham gia chương trình trực tuyến trong tương lai. Lựa chọn chỉ được giữ khi trang này mở; không có đăng ký hay thông tin nào được lưu hoặc gửi.',choose:'Tìm hiểu cách tham gia',none:'Chưa chọn',options:[
 {id:'watch',label:'Xem thông tin chung',detail:'Hình thức dự kiến cho phép xem theo nhịp riêng, không cần hiển thị tên hoặc hình ảnh với người tham gia khác.'},
 {id:'group',label:'Tham gia khi tắt camera và micrô',detail:'Buổi nhóm dự kiến cho phép chọn tên hiển thị. Người hướng dẫn và người tham gia khác có thể thấy tên hiển thị và nội dung bạn viết trong trò chuyện nhóm.'},
 {id:'private',label:'Hỏi riêng người hướng dẫn',detail:'Một cách dự kiến để gửi câu hỏi riêng. Người hướng dẫn hoặc nhân viên có thể xem câu hỏi; theo thiết kế đề xuất, câu hỏi không được chia sẻ với nhóm.'},
 {id:'individual',label:'Yêu cầu trò chuyện riêng',detail:'Một cuộc trò chuyện một-một dự kiến. Người hỗ trợ sẽ thấy những gì bạn chọn chia sẻ.'}],recording:'Đề xuất mặc định không ghi hình người tham gia. Trước khi triển khai, đơn vị cung cấp cần giải thích việc xem, ghi hình, lưu trữ và ai có thể xem thông tin.',caveat:'Không thể bảo đảm ẩn danh. Tùy dịch vụ hoặc tài khoản, địa chỉ email, hồ sơ hoặc thông tin kết nối có thể hiển thị với nền tảng hoặc đơn vị tổ chức. Hỗ trợ cá nhân có thể cần một số thông tin để tư vấn phù hợp.'}
};
let selectedTrainingPrivacy = '';
function trainingPrivacy(){
  const copy=trainingPrivacyText[lang]||trainingPrivacyText.ja;
  const selected=copy.options.find(option=>option.id===selectedTrainingPrivacy);
  return `<section class="training-privacy privacy-panel" aria-labelledby="training-privacy-title"><h2 id="training-privacy-title">${copy.heading}</h2><p>${copy.intro}</p><fieldset class="training-privacy-options"><legend>${copy.choose}</legend>${copy.options.map(option=>`<label><input type="radio" name="training-privacy-choice" value="${option.id}" ${selectedTrainingPrivacy===option.id?'checked':''}><span>${option.label}</span></label>`).join('')}</fieldset><div class="training-privacy-detail" aria-live="polite" role="status">${selected?selected.detail:copy.none}</div><p>${copy.recording}</p><p>${copy.caveat}</p></section>`;
}
function bindTrainingPrivacy(){
  document.querySelectorAll('input[name="training-privacy-choice"]').forEach(input=>input.onchange=()=>{
    const options=(trainingPrivacyText[lang]||trainingPrivacyText.ja).options;
    const selected=options.find(option=>option.id===input.value);
    if(!selected)return;
    selectedTrainingPrivacy=selected.id;
    const detail=document.querySelector('.training-privacy-detail');
    if(detail)detail.textContent=selected.detail;
  });
}
