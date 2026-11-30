export type ResolutionStatus = 'Unresolved' | 'Unknown'

export type FeedbackCase = {
  id: string
  title: string
  scenario: string
  account: string
  sourceChannel: string
  originalFeedback: string
  concernType: string
  mainConcern: string
  informationSource: string
  communicationBarrier: string
  resolutionStatus: ResolutionStatus
  evidenceQuote: string
  chineseTitle?: string
  chineseTranslation?: string
}

// Synthetic Data only. These are not quotes from real caregivers or a real study.
export const feedbackCases: FeedbackCase[] = [
  {
    id: 'CL-2401',
    title: 'No words for a short night cough',
    scenario: 'Symptom interpretation',
    account: 'Synthetic caregiver diary',
    sourceChannel: 'Caregiver diary',
    originalFeedback:
      "Last Tuesday I woke around two because my eight-year-old was coughing in short bursts, then went quiet. In the morning I tried to write it down, but 'a little cough' felt wrong and 'bad night' felt too vague. I still do not have words that match what I actually heard.",
    concernType: 'Uncertainty',
    mainConcern: 'Difficulty describing brief nighttime coughing accurately',
    informationSource: 'The caregiver’s own memory of the night, written down the next morning',
    communicationBarrier:
      "Phrases like 'a little cough' and 'bad night' do not match the cough they heard",
    resolutionStatus: 'Unknown',
    evidenceQuote: 'I still do not have words that match what I actually heard.',
    chineseTranslation:
      '上周二凌晨两点左右，我因为八岁的孩子一阵阵咳嗽醒了过来，后来咳嗽又停了。第二天早上我想把这件事记下来，但写成“有一点咳嗽”觉得不准确，写成“昨晚情况不好”又太笼统。我还是找不到能准确描述当时听到的咳嗽的词。',
  },
  {
    id: 'CL-2402',
    title: 'A few coughs, a sleepless night',
    scenario: 'Symptom interpretation',
    account: 'Synthetic caregiver diary',
    sourceChannel: 'Caregiver diary',
    originalFeedback:
      "Sometimes my child still coughs a few times in the middle of the night, even when we've been using the nebulizer. As soon as I hear the coughing, I can't fall back asleep. I lie there worrying, even after the coughing has stopped.",
    concernType: 'Caregiver Worry / Anxiety',
    mainConcern: 'Worry about nighttime coughing despite nebulizer use',
    informationSource: "Caregiver's nighttime observation",
    communicationBarrier: 'Unknown',
    resolutionStatus: 'Unknown',
    evidenceQuote: 'I lie there worrying, even after the coughing has stopped.',
    chineseTranslation:
      '有时候明明一直在做雾化，孩子半夜还是会咳嗽几声。只要一听到咳嗽声，我就再也睡不着了。即使孩子已经不咳了，我还是躺在那里一直担心。',
  },
  {
    id: 'CL-2403',
    title: 'The detail I left out at the appointment',
    chineseTitle: '看诊时漏说的那段经历',
    scenario: 'Clinical communication',
    account: 'Synthetic post-visit caregiver interview',
    sourceChannel: 'Synthetic post-visit caregiver interview',
    originalFeedback:
      "At the appointment, the doctor asked whether my child had been coughing recently. I just said, 'A little, over the weekend.' But I was thinking about a birthday party where my child coughed several times while eating cake, then ran around with the other kids without coughing. I didn't mention that difference, and afterward I wondered whether it mattered.",
    concernType: 'Communication Barrier',
    mainConcern: 'Whether an omitted coughing detail mattered at the appointment',
    informationSource: "Caregiver's recollection of the birthday party",
    communicationBarrier:
      'A brief answer omitted a potentially relevant difference between situations',
    resolutionStatus: 'Unknown',
    evidenceQuote:
      "I didn't mention that difference, and afterward I wondered whether it mattered.",
    chineseTranslation:
      '看诊的时候，医生问我孩子最近有没有咳嗽。我就简单说了一句：‘周末有点咳。’其实我当时想到的是，孩子在生日聚会上吃蛋糕时咳了好几声，但后来又跟其他小朋友跑来跑去，没有再咳嗽。我没有把这个前后的差别告诉医生，后来又一直在想，这个细节到底重不重要。',
  },
  {
    id: 'CL-2404',
    title: 'Different experiences, more questions',
    chineseTitle: '不同的经验，更多的疑问',
    scenario: 'Peer and online information',
    account: 'Synthetic caregiver interview',
    sourceChannel: 'Synthetic caregiver interview',
    originalFeedback:
      "My nine-year-old really wants to join the school soccer team. In an online group for parents of children with asthma, one parent said their child can take part in the whole soccer practice, while another said they sometimes keep their child out when the weather is cold. I know every child is different, but I started wondering how those experiences relate to my own child. I'm planning to ask our doctor at the next appointment.",
    concernType: 'Uncertainty',
    mainConcern: "Whether other families' soccer experiences apply to their child",
    informationSource: 'Online parent support group',
    communicationBarrier: 'None reported',
    resolutionStatus: 'Unknown',
    evidenceQuote:
      'I know every child is different, but I started wondering how those experiences relate to my own child.',
    chineseTranslation:
      '我九岁的孩子特别想参加学校的足球队。我在一个哮喘儿童家长群里看到，有位家长说自己的孩子可以参加整场足球训练，另一位家长说天气冷的时候，他们有时会让孩子不参加。我知道每个孩子的情况不一样，但看完以后，我开始想这些经历对我家孩子意味着什么。我准备下次看诊的时候问问医生。',
  },
  {
    id: 'CL-2405',
    title: 'Why does school seem so different?',
    chineseTitle: '为什么孩子一到学校情况就不一样？',
    scenario: 'Peer and online information',
    account: 'Synthetic online parent post',
    sourceChannel: 'Synthetic online parent post',
    originalFeedback:
      "My child has asthma, and we've been following the treatment plan, but going to school is still a struggle. He gets really breathless climbing the stairs to his classroom, and he's already missed several days. What confuses me is that he can run around and play outside at other times without the same trouble. We've seen doctors, but I still don't understand why it seems worse at school. Has anyone else's child experienced something similar? I'm really worried about how he'll manage school.",
    concernType: 'Uncertainty',
    mainConcern: 'Why breathlessness seems worse at school than during play',
    informationSource: "Caregiver's observations and previous medical consultations",
    communicationBarrier: 'None reported',
    resolutionStatus: 'Unknown',
    evidenceQuote:
      'What confuses me is that he can run around and play outside at other times without the same trouble.',
    chineseTranslation:
      '我家孩子有哮喘，我们也一直按照治疗方案来，但上学还是很困难。他爬楼梯去教室的时候就喘得厉害，已经请了好几次假。让我想不通的是，平时带他出去玩，跑跑跳跳又没有同样的情况。我们也看过医生，但我还是不明白为什么一到学校就更严重。有没有其他家长遇到过类似情况？我真的很担心他以后怎么正常上学。',
  },
  {
    id: 'CL-2406',
    title: 'Should I tell the doctor what I read online?',
    chineseTitle: '我该把网上看到的信息告诉医生吗？',
    scenario: 'Peer and online information',
    account: 'Synthetic post-visit caregiver interview',
    sourceChannel: 'Synthetic post-visit caregiver interview',
    originalFeedback:
      "Before our last appointment, I read the clinic's webpage about keeping a symptom diary. In a parents' group, people were discussing what they write down when their children cough at night. I wanted to ask the doctor whether those details would be useful, but I worried that mentioning the group would sound like I trusted strangers more than the clinic. So I only answered the questions I was asked. Afterwards, I wished I had brought it up.",
    concernType: 'Communication Barrier',
    mainConcern: 'Whether to discuss online information with the doctor',
    informationSource: 'Clinic webpage and online parent group',
    communicationBarrier:
      'Worry about how the doctor might perceive information from an online parent group',
    resolutionStatus: 'Unknown',
    evidenceQuote:
      'I worried that mentioning the group would sound like I trusted strangers more than the clinic.',
    chineseTranslation:
      '上次看诊前，我看了诊所网站上关于记录症状日记的说明。后来在一个家长群里，大家也在讨论孩子晚上咳嗽时会记录哪些情况。我本来想问问医生，这些细节有没有必要记录下来，但又担心提起家长群，会让医生觉得我更相信网上陌生人的话，而不是诊所的建议。所以看诊的时候，我只是回答了医生问我的问题。后来想想，还是有点后悔当时没有问。',
  },
  {
    id: 'CL-2407',
    title: 'When my child said everything was fine',
    chineseTitle: '当孩子自己说一切都好的时候',
    scenario: 'Clinical communication',
    account: 'Synthetic post-visit caregiver interview',
    sourceChannel: 'Synthetic post-visit caregiver interview',
    originalFeedback:
      "During the appointment, the doctor asked my son how he had been feeling. He said, 'Fine.' But I'd noticed that he'd been stopping to rest more often when playing with his friends. I wanted to mention it, but I didn't want to make him feel like I was correcting him in front of the doctor. So I stayed quiet. Afterwards, I wondered if I should have said something.",
    concernType: 'Communication Barrier',
    mainConcern: "Hesitation to share observations that differ from the child's account",
    informationSource: "Caregiver's observations and child's account",
    communicationBarrier:
      "Hesitation to offer an observation that differs from the child's account",
    resolutionStatus: 'Unknown',
    evidenceQuote:
      "I didn't want to make him feel like I was correcting him in front of the doctor.",
    chineseTranslation:
      '看诊的时候，医生问我儿子最近感觉怎么样，他说‘挺好的’。但我注意到，他最近跟朋友玩的时候，比以前更经常停下来休息。我本来想补充一下，又怕当着医生的面说这些，会让孩子觉得我在纠正他，所以就没说。后来我又想，是不是应该把这个情况告诉医生。',
  },
  {
    id: 'CL-2408',
    title: 'More than one concern, but only one question',
    chineseTitle: '不止一个担忧，却只能选一个主要问题？',
    scenario: 'Clinical communication',
    account: 'Synthetic pre-visit form feedback',
    sourceChannel: 'Synthetic pre-visit form feedback',
    originalFeedback:
      "Before my son's asthma appointment, the online form asked what our 'main concern' was. I wrote 'coughing at night,' but I also wanted to talk about him sitting out of PE and what to tell his teacher if he starts coughing at school. I wasn't sure if I could list more than one thing, so I left the other questions off the form.",
    concernType: 'Communication Barrier',
    mainConcern: 'Difficulty including multiple concerns on a pre-visit form',
    informationSource: "Caregiver's observations and the pre-visit form",
    communicationBarrier:
      "Caregiver interpreted 'main concern' as a request to list only one issue",
    resolutionStatus: 'Unknown',
    evidenceQuote:
      "I wasn't sure if I could list more than one thing, so I left the other questions off the form.",
    chineseTranslation:
      '带儿子去复诊前，我填写了一份网上的就诊准备表，上面问我们‘最主要的担忧是什么’。我写了‘晚上咳嗽’，但其实我还想问问孩子在学校体育课上不能参加活动的情况，以及如果他在学校咳嗽，我应该怎么跟老师沟通。我不确定能不能填写不止一个问题，所以最后就没有把其他问题写进去。',
  },
  {
    id: 'CL-2409',
    title: 'The questions I brought but never asked',
    chineseTitle: '带去看诊却没来得及问的问题',
    scenario: 'Clinical communication',
    account: 'Synthetic post-visit caregiver interview',
    sourceChannel: 'Synthetic post-visit caregiver interview',
    originalFeedback:
      "Before my son's asthma appointment, I wrote three questions on the back of an envelope: about coughing after PE, an upcoming sleepover, and what I should pay attention to when he gets a cold. We spent quite a bit of the appointment going through a form for school. I managed to ask about PE, but by then the visit was wrapping up. On the way home, I found the envelope still in my coat pocket. I'd written everything down so I wouldn't forget, but I never got to the other two questions.",
    concernType: 'Communication Barrier',
    mainConcern: 'Prepared questions left unasked during the appointment',
    informationSource: "Caregiver's observations and prepared question list",
    communicationBarrier:
      'Other appointment tasks took time, and two prepared questions were not raised',
    resolutionStatus: 'Unknown',
    evidenceQuote:
      "I'd written everything down so I wouldn't forget, but I never got to the other two questions.",
    chineseTranslation:
      '带儿子去复诊前，我在一个信封背面写了三个想问的问题：体育课后咳嗽的事、马上要参加的一次过夜活动，还有孩子感冒时需要留意些什么。看诊的时候，我们花了不少时间处理学校要求填写的表格。我问了体育课的事情，但那时候看诊也快结束了。回家路上，我发现那个信封还放在外套口袋里。明明提前写下来就是怕忘记，结果另外两个问题还是没问成。',
  },
  {
    id: 'CL-2410',
    title: 'Sneezing, a runny nose, then wheezing',
    chineseTitle: '先打喷嚏、流清水鼻涕，再干咳、喘',
    scenario: 'Symptom interpretation',
    account: 'Synthetic online parent-group post',
    sourceChannel: 'Synthetic online parent-group post',
    originalFeedback:
      "Does anyone else's child seem to follow this pattern? Before what I think are asthma flare-ups, my child seems to start sneezing and having a clear runny nose, then develops a dry cough, and later starts wheezing. I've noticed the same sequence more than once, but I'm not sure whether these symptoms are connected or whether other parents have noticed something similar. I wanted to ask here because I'm trying to understand what happens before my child's breathing gets worse.",
    concernType: 'Uncertainty',
    mainConcern: 'Whether the recurring sequence of symptoms is connected',
    informationSource: "Caregiver's repeated observations of symptom sequence",
    communicationBarrier: 'None reported',
    resolutionStatus: 'Unknown',
    evidenceQuote:
      "I've noticed the same sequence more than once, but I'm not sure whether these symptoms are connected",
    chineseTranslation:
      '群里有没有孩子和我家情况类似？每次我感觉孩子快要哮喘发作时，好像都会先打喷嚏、流清水鼻涕，接着开始干咳，之后才出现喘息。我已经不止一次注意到这个顺序，但不确定这些表现是否真的有关联，也不知道其他家长有没有观察到类似情况。所以想在群里问问，看看大家有没有类似的经历，我也想更好地理解孩子呼吸情况变差之前发生了什么。',
  },
  {
    id: 'CL-2411',
    title: 'I could describe the cough, but not what I was worried about',
    chineseTitle: '我能描述孩子什么时候咳嗽，却说不清自己究竟担心什么',
    scenario: 'Digital health',
    account: 'Synthetic patient portal message',
    sourceChannel: 'Synthetic patient portal message',
    originalFeedback:
      "After my child's asthma check-up, I wanted to tell the clinic about the coughing that evening. It came and went: during homework, not at dinner, and again before bed. I opened the patient portal and typed those times, but it sounded more like a list than an explanation of what worried me. I wasn't sure what to ask, so I closed the message without sending it.",
    concernType: 'Uncertainty',
    mainConcern: 'Difficulty turning cough observations into a clear question',
    informationSource: "Caregiver's own observations of cough timing",
    communicationBarrier:
      'Difficulty translating symptom observations into a clear question',
    resolutionStatus: 'Unknown',
    evidenceQuote:
      "I wasn't sure what to ask, so I closed the message without sending it.",
    chineseTranslation:
      '孩子做完哮喘复诊后，那天晚上我还想把咳嗽的情况告诉诊所。咳嗽时有时无：写作业的时候咳了，吃晚饭时没有咳，睡觉前又咳了。我打开患者门户网站，试着把这些时间记录下来，但写出来更像一份时间清单，而不是对自己担忧的解释。我不知道该问些什么，最后还是关掉了消息，没有发送。',
  },
  {
    id: 'CL-2412',
    title: "We noticed different things, but didn't know what to tell the doctor",
    chineseTitle: '我们观察到的情况不一样，也不知道该告诉医生哪些',
    scenario: 'Symptom monitoring',
    account: 'Synthetic family conversation note',
    sourceChannel: 'Synthetic family conversation note',
    originalFeedback:
      "My partner and I have both been paying attention to our child's asthma symptoms, but we seem to notice different things. I tend to write down every coughing episode, while my partner is more concerned about the coughing that wakes our child at night or happens during play. When we looked at our notes before the next appointment, we weren't sure which details were important enough to share with the doctor, or whether we were missing something by focusing on different things.",
    concernType: 'Uncertainty',
    mainConcern: 'Which symptom observations from both caregivers are worth sharing',
    informationSource: 'Different observations recorded by two caregivers',
    communicationBarrier:
      'Different observation priorities make it difficult to organize a shared symptom account',
    resolutionStatus: 'Unknown',
    evidenceQuote:
      "we weren't sure which details were important enough to share with the doctor",
    chineseTranslation:
      '我和伴侣一直都在留意孩子的哮喘症状，但我们注意到的东西似乎不太一样。我习惯把每一次咳嗽都记下来，而伴侣更关注那些会让孩子半夜醒来，或者在玩耍时出现的咳嗽。下一次复诊前，我们一起看了各自的记录，却不知道哪些细节值得告诉医生，也不知道我们关注的重点不同，会不会遗漏了什么重要信息。',
  },
]
