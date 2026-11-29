// Contact choices are interactive demonstrations only; no service or message is connected.
const contactOptionText = {
  ja: {
    heading:'相談方法を選ぶ',
    intro:'将来、使いやすい方法で相談できるようにするためのイメージです。',
    notice:'これは試作品です。どの方法を選んでも、メッセージの送信や予約は行われません。',
    options:[
      {id:'line',label:'LINEで相談',description:'チャットで相談する方法のイメージ',selected:'LINEでの相談を選択しました。これは体験用で、LINEは開かず、メッセージも送信されません。'},
      {id:'email',label:'メールで相談',description:'メールで相談する方法のイメージ',selected:'メールでの相談を選択しました。これは体験用で、メールは作成・送信されません。'},
      {id:'video',label:'ビデオ相談を希望',description:'オンラインで顔を見ながら相談する方法のイメージ',selected:'ビデオ相談を選択しました。これは体験用で、予約や通話は行われません。'}
    ],
    realHelp:'実際のご相談は、下にある市町村の公式相談窓口をご利用ください。'
  },
  en: {
    heading:'Choose how to get in touch',
    intro:'Explore how you might be able to contact a support person in a future service.',
    notice:'This is a prototype. Choosing an option does not send a message or make a booking.',
    options:[
      {id:'line',label:'Contact via LINE',description:'A possible way to chat',selected:'You chose LINE. This is a demonstration: LINE will not open and no message will be sent.'},
      {id:'email',label:'Contact by email',description:'A possible way to write to a support person',selected:'You chose email. This is a demonstration: no email will be created or sent.'},
      {id:'video',label:'Request a video consultation',description:'A possible way to talk online',selected:'You chose video consultation. This is a demonstration: no appointment or call will be made.'}
    ],
    realHelp:'For support now, please use the official municipal contact directory below.'
  },
  pt: {
    heading:'Escolha como entrar em contato',
    intro:'Veja como poderia conversar com uma pessoa de apoio em um serviço futuro.',
    notice:'Este é um protótipo. Escolher uma opção não envia mensagem nem faz agendamento.',
    options:[
      {id:'line',label:'Contato pelo LINE',description:'Uma possível conversa por mensagens',selected:'Você escolheu LINE. Esta é uma demonstração: o LINE não será aberto e nenhuma mensagem será enviada.'},
      {id:'email',label:'Contato por e-mail',description:'Uma possível forma de escrever para a equipe',selected:'Você escolheu e-mail. Esta é uma demonstração: nenhum e-mail será criado ou enviado.'},
      {id:'video',label:'Solicitar consulta por vídeo',description:'Uma possível conversa on-line',selected:'Você escolheu consulta por vídeo. Esta é uma demonstração: não haverá agendamento nem chamada.'}
    ],
    realHelp:'Para receber apoio agora, consulte os contatos municipais oficiais abaixo.'
  },
  zh: {
    heading:'选择联系方式',
    intro:'了解未来服务中可能提供的咨询方式。',
    notice:'这是试用版本。选择方式不会发送消息或预约咨询。',
    options:[
      {id:'line',label:'通过 LINE 联系',description:'可能的聊天咨询方式',selected:'您选择了 LINE。这是演示，不会打开 LINE 或发送消息。'},
      {id:'email',label:'通过电子邮件联系',description:'可能的邮件咨询方式',selected:'您选择了电子邮件。这是演示，不会创建或发送邮件。'},
      {id:'video',label:'申请视频咨询',description:'可能的在线视频咨询方式',selected:'您选择了视频咨询。这是演示，不会预约或发起通话。'}
    ],
    realHelp:'如需实际帮助，请使用下方市町村的官方咨询窗口。'
  },
  vi: {
    heading:'Chọn cách liên hệ',
    intro:'Xem những cách có thể liên hệ với người hỗ trợ trong dịch vụ tương lai.',
    notice:'Đây là bản dùng thử. Việc chọn cách liên hệ không gửi tin nhắn hay đặt lịch.',
    options:[
      {id:'line',label:'Liên hệ qua LINE',description:'Một cách có thể trao đổi qua tin nhắn',selected:'Bạn đã chọn LINE. Đây là bản dùng thử: LINE sẽ không mở và không có tin nhắn nào được gửi.'},
      {id:'email',label:'Liên hệ qua email',description:'Một cách có thể viết cho người hỗ trợ',selected:'Bạn đã chọn email. Đây là bản dùng thử: không có email nào được tạo hoặc gửi.'},
      {id:'video',label:'Yêu cầu tư vấn qua video',description:'Một cách có thể trò chuyện trực tuyến',selected:'Bạn đã chọn tư vấn qua video. Đây là bản dùng thử: không có lịch hẹn hay cuộc gọi nào được thực hiện.'}
    ],
    realHelp:'Để được hỗ trợ thực tế, hãy dùng danh sách liên hệ chính thức của địa phương bên dưới.'
  }
};

function contactOptions(selected = '') {
  const text = contactOptionText[lang] || contactOptionText.ja;
  return `<section class="contact-options" aria-labelledby="contact-options-heading">
    <h2 id="contact-options-heading">${text.heading}</h2>
    <p>${text.intro}</p>
    <p class="notice">${text.notice}</p>
    <div class="contact-options-grid">${text.options.map(option => `<button type="button" class="contact-option" data-demo-contact="${option.id}" aria-pressed="${selected === option.id}"><strong>${option.label}</strong><span>${option.description}</span></button>`).join('')}</div>
    <p class="contact-selection" role="status" aria-live="polite">${contactSelection(selected)}</p>
    <p>${text.realHelp}</p>
  </section>`;
}

function contactSelection(channel) {
  const text = contactOptionText[lang] || contactOptionText.ja;
  return text.options.find(option => option.id === channel)?.selected || '';
}
