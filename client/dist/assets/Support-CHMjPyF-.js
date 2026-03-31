import{_ as V,o as H,b as e,c as r,d as s,e as a,u as I,v as T,F as _,r as f,g as z,w as c,h as m,i as k,l as b,t as o,x as F,y as S,k as p}from"./index-BJBP1sIB.js";const x={class:"support-page"},O={class:"container section"},$={class:"search-bar"},B={class:"faq-categories"},P=["onClick"],G={class:"container"},M={class:"faq-list"},A=["onClick"],E={class:"faq-icon"},J={class:"faq-text"},Z={class:"faq-answer"},Q=["innerHTML"],R={key:0,class:"empty-state"},U={class:"services-section section"},j={class:"container"},K={class:"services-grid"},W={class:"service-card"},X={class:"service-card"},Y={class:"downloads-section"},ss={class:"container"},ls={class:"downloads-grid"},ns={class:"download-icon"},is={class:"download-info"},os=["onClick"],ts={class:"guides-section section"},es={class:"container"},rs={class:"guides-grid"},as={class:"guide-card"},us={class:"guide-card"},ds={class:"guide-card"},cs={class:"contact-section"},ps={class:"container"},gs={class:"contact-card"},vs={class:"contact-buttons"},ms={__name:"Support",setup(ws){const u=m(""),g=m("all"),v=m(null),N=[{id:"all",name:"全部",icon:"📋"},{id:"selection",name:"选型咨询",icon:"🔍"},{id:"technical",name:"技术问题",icon:"⚙️"},{id:"operation",name:"运维问题",icon:"🔧"},{id:"business",name:"商务问题",icon:"💼"}],y=[{icon:"🔍",category:"selection",question:"如何选择适合自己的水质在线监测设备？",answer:`<p>选择水质监测设备需要考虑以下几个因素：</p>
      <ul>
        <li><strong>监测参数</strong>：根据实际需求确定需要监测的参数（如COD、氨氮、总磷等）</li>
        <li><strong>处理规模</strong>：根据污水设施的处理规模选择合适的设备型号</li>
        <li><strong>安装环境</strong>：考虑是否有电力供应、是否需要太阳能供电</li>
        <li><strong>数据传输</strong>：选择合适的通信方式（4G/NB-IoT/有线）</li>
      </ul>
      <p>如果您不确定如何选择，可以联系我们的销售顾问，我们提供免费选型咨询服务。</p>`},{icon:"🔍",category:"selection",question:"微型站和小型站有什么区别？",answer:`<p>微型站和小型站的主要区别在于监测规模和配置：</p>
      <ul>
        <li><strong>微型站</strong>：适用于分散式农村污水设施，处理规模0-200户，体积小、安装简便，运维周期可达60天以上</li>
        <li><strong>小型站</strong>：适用于镇级污水处理厂，处理规模200-2000户，监测参数更全面，数据精度更高</li>
      </ul>
      <p>两种站型都支持4G无线传输和智慧水务平台接入。</p>`},{icon:"🔍",category:"selection",question:"设备支持哪些监测参数？",answer:`<p>我们的水质在线监测设备支持以下参数：</p>
      <ul>
        <li>化学需氧量 (COD)</li>
        <li>氨氮 (NH3-N)</li>
        <li>总磷 (TP)</li>
        <li>总氮 (TN)</li>
        <li>pH值</li>
        <li>溶解氧 (DO)</li>
        <li>流量</li>
        <li>浊度</li>
        <li>电导率</li>
      </ul>
      <p>具体参数组合可根据实际需求定制。</p>`},{icon:"⚙️",category:"technical",question:"设备如何接入监控平台？",answer:`<p>我们的设备支持多种方式接入监控平台：</p>
      <ul>
        <li><strong>HJ212协议</strong>：符合国家HJ212标准协议，可直接对接省级监控平台</li>
        <li><strong>API对接</strong>：提供标准RESTful API，支持第三方平台对接</li>
        <li><strong>私有协议</strong>：可根据客户需求定制通信协议</li>
      </ul>
      <p>我们提供完整的对接技术支持，确保数据稳定传输。</p>`},{icon:"⚙️",category:"technical",question:"设备在低温环境下能否正常工作？",answer:`<p>我们的设备可在以下环境条件下正常工作：</p>
      <ul>
        <li><strong>工作温度</strong>：-10°C ~ 45°C（标准版）</li>
        <li><strong>宽温版本</strong>：-20°C ~ 60°C（需定制）</li>
        <li><strong>存储温度</strong>：-30°C ~ 70°C</li>
      </ul>
      <p>对于北方寒冷地区，我们建议选择带加热装置的设备型号，或选择太阳能供电方案（太阳能板可为设备加热）。</p>`},{icon:"⚙️",category:"technical",question:"数据采集频率是多少？可以调整吗？",answer:`<p>设备数据采集频率可以灵活配置：</p>
      <ul>
        <li><strong>标准模式</strong>：每5分钟采集一次数据</li>
        <li><strong>快速模式</strong>：每2分钟采集一次数据（用于调试）</li>
        <li><strong>节能模式</strong>：每15分钟采集一次数据（延长运维周期）</li>
      </ul>
      <p>采集频率可通过智慧水务平台远程配置，无需现场操作。</p>`},{icon:"🔧",category:"operation",question:"设备运维周期是多长？需要多久维护一次？",answer:`<p>不同设备的运维周期有所不同：</p>
      <ul>
        <li><strong>免试剂监测设备</strong>：运维周期可达60天以上，主要工作是定期添加试剂（如果有）</li>
        <li><strong>常规监测设备</strong>：运维周期约30天，需要定期更换试剂、清洗传感器</li>
        <li><strong>传感器维护</strong>：建议每3-6个月进行校准和清洁</li>
      </ul>
      <p>我们还提供运维托管服务，由专业团队负责设备维护。</p>`},{icon:"🔧",category:"operation",question:"设备出现故障怎么办？响应时间是多久？",answer:`<p>我们提供完善的售后服务保障：</p>
      <ul>
        <li><strong>故障响应</strong>：省会城市2小时内到场，其他地区24小时内到场</li>
        <li><strong>远程诊断</strong>：通过智慧水务平台进行远程故障诊断</li>
        <li><strong>备机服务</strong>：提供备用设备，确保监测不中断</li>
        <li><strong>质保期限</strong>：设备质保期1年，传感器质保6个月</li>
      </ul>`},{icon:"🔧",category:"operation",question:"如何判断传感器需要清洗或校准？",answer:`<p>以下情况表明传感器需要维护：</p>
      <ul>
        <li>监测数据持续偏离正常范围</li>
        <li>数据波动异常或无变化</li>
        <li>报警频繁出现</li>
        <li>设备运行时间达到维护周期</li>
      </ul>
      <p>智慧水务平台会提示设备维护周期，并在达到周期时提醒运维人员。</p>`},{icon:"💼",category:"business",question:"产品有现货吗？交货周期是多久？",answer:`<p>我们的交货周期如下：</p>
      <ul>
        <li><strong>标准产品</strong>：有现货，3-5个工作日发货</li>
        <li><strong>定制产品</strong>：10-15个工作日</li>
        <li><strong>批量采购</strong>：根据数量确定交货周期</li>
      </ul>
      <p>偏远地区可能需要额外增加物流时间。</p>`},{icon:"💼",category:"business",question:"可以提供样机试用吗？",answer:`<p>是的，我们可以提供样机试用服务：</p>
      <ul>
        <li>试用周期：1-2周</li>
        <li>试用押金：根据设备价值收取，试用后退还</li>
        <li>技术支持：提供免费安装调试和培训</li>
      </ul>
      <p>试用满意后可直接购买，试用费用可抵扣货款。</p>`},{icon:"💼",category:"business",question:"批量采购有折扣吗？",answer:`<p>我们有完善的批量采购优惠政策：</p>
      <ul>
        <li><strong>5-10台</strong>：享受出厂价9.5折</li>
        <li><strong>11-50台</strong>：享受出厂价9折</li>
        <li><strong>50台以上</strong>：享受出厂价8.5折或更低</li>
      </ul>
      <p>具体折扣请与销售顾问洽谈，我们可根据项目情况提供最优方案。</p>`}],w=m([...y]),L=[{icon:"📖",name:"产品选型手册",desc:"详细的产品参数对比和选型指南"},{icon:"📄",name:"技术方案白皮书",desc:"各场景解决方案技术文档"},{icon:"🎬",name:"安装培训视频",desc:"设备安装调试视频教程"},{icon:"📊",name:"运维手册",desc:"日常运维操作指南"}],h=i=>{v.value=v.value===i?null:i},q=()=>{w.value=y.filter(i=>{const l=g.value==="all"||i.category===g.value,C=!u.value||i.question.toLowerCase().includes(u.value.toLowerCase())||i.answer.toLowerCase().includes(u.value.toLowerCase());return l&&C})},D=i=>{alert(`即将下载：${i.name}
（实际下载功能需对接后端）`)};return H(()=>{document.title="技术支持 - 湛蓝之源智慧水务"}),(i,l)=>{const C=k("el-input"),d=k("router-link");return e(),r("div",x,[l[31]||(l[31]=s("div",{class:"page-header"},[s("div",{class:"container"},[s("h1",null,"技术支持"),s("p",null,"常见问题解答与技术支持服务")])],-1)),s("div",O,[s("div",$,[a(C,{modelValue:u.value,"onUpdate:modelValue":l[0]||(l[0]=n=>u.value=n),placeholder:"搜索问题...",size:"large","prefix-icon":I(T),clearable:"",onInput:q},null,8,["modelValue","prefix-icon"])]),s("div",B,[(e(),r(_,null,f(N,n=>s("button",{key:n.id,class:b(["category-btn",{active:g.value===n.id}]),onClick:t=>{g.value=n.id,q()}},o(n.icon)+" "+o(n.name),11,P)),64))])]),s("div",G,[s("div",M,[(e(!0),r(_,null,f(w.value,(n,t)=>(e(),r("div",{key:t,class:"faq-item"},[s("div",{class:"faq-question",onClick:Cs=>h(t)},[s("span",E,o(n.icon),1),s("span",J,o(n.question),1),s("span",{class:b(["faq-arrow",{open:v.value===t}])},"▼",2)],8,A),F(s("div",Z,[s("div",{innerHTML:n.answer},null,8,Q)],512),[[S,v.value===t]])]))),128))]),w.value.length===0?(e(),r("div",R,[...l[2]||(l[2]=[s("p",null,"未找到相关问题，请尝试其他关键词或联系客服",-1)])])):z("",!0)]),s("section",U,[s("div",j,[l[12]||(l[12]=s("div",{class:"section-title"},[s("h2",null,"技术服务"),s("p",null,"我们提供全方位的专业技术支持")],-1)),s("div",K,[l[10]||(l[10]=s("div",{class:"service-card"},[s("div",{class:"service-icon"},"📞"),s("h3",null,"电话支持"),s("p",null,"工作日9:00-18:00专业工程师在线解答"),s("a",{href:"tel:400-888-8888",class:"service-link"},"400-888-8888")],-1)),s("div",W,[l[3]||(l[3]=s("div",{class:"service-icon"},"💬",-1)),l[4]||(l[4]=s("h3",null,"在线客服",-1)),l[5]||(l[5]=s("p",null,"即时响应，快速解决您的问题",-1)),s("button",{class:"service-link",onClick:l[1]||(l[1]=n=>i.showChat=!0)},"立即咨询")]),l[11]||(l[11]=s("div",{class:"service-card"},[s("div",{class:"service-icon"},"📧"),s("h3",null,"邮件支持"),s("p",null,"24小时内回复您的技术问题"),s("a",{href:"mailto:support@zlzyhb.com",class:"service-link"},"support@zlzyhb.com")],-1)),s("div",X,[l[7]||(l[7]=s("div",{class:"service-icon"},"🔧",-1)),l[8]||(l[8]=s("h3",null,"上门服务",-1)),l[9]||(l[9]=s("p",null,"专业工程师现场安装调试培训",-1)),a(d,{to:"/contact",class:"service-link"},{default:c(()=>[...l[6]||(l[6]=[p("预约服务",-1)])]),_:1})])])])]),s("section",Y,[s("div",ss,[l[13]||(l[13]=s("div",{class:"section-title"},[s("h2",null,"资料下载"),s("p",null,"产品手册、技术方案、培训视频")],-1)),s("div",ls,[(e(),r(_,null,f(L,n=>s("div",{class:"download-item",key:n.name},[s("div",ns,o(n.icon),1),s("div",is,[s("h4",null,o(n.name),1),s("p",null,o(n.desc),1)]),s("button",{class:"download-btn",onClick:t=>D(n)}," 下载 ",8,os)])),64))])])]),s("section",ts,[s("div",es,[l[26]||(l[26]=s("div",{class:"section-title"},[s("h2",null,"选型指南"),s("p",null,"根据实际需求选择合适的监测方案")],-1)),s("div",rs,[s("div",as,[l[15]||(l[15]=s("h3",null,"🏘️ 村级监测站选型",-1)),l[16]||(l[16]=s("p",null,"处理规模：0-200户农村用户",-1)),l[17]||(l[17]=s("ul",null,[s("li",null,"推荐设备：ZL-CN-0011 / ZL-CN-0012"),s("li",null,"监测参数：COD、氨氮、pH、流量"),s("li",null,"供电方式：市电或太阳能"),s("li",null,"运维周期：60天以上")],-1)),a(d,{to:"/solutions#village",class:"guide-link"},{default:c(()=>[...l[14]||(l[14]=[p("查看方案 →",-1)])]),_:1})]),s("div",us,[l[19]||(l[19]=s("h3",null,"🏢 镇级监测站选型",-1)),l[20]||(l[20]=s("p",null,"处理规模：200-2000户",-1)),l[21]||(l[21]=s("ul",null,[s("li",null,"推荐设备：总磷总氮在线监测仪"),s("li",null,"监测参数：COD、氨氮、总磷、总氮"),s("li",null,"供电方式：市电380V"),s("li",null,"运维周期：30天以上")],-1)),a(d,{to:"/solutions#town",class:"guide-link"},{default:c(()=>[...l[18]||(l[18]=[p("查看方案 →",-1)])]),_:1})]),s("div",ds,[l[23]||(l[23]=s("h3",null,"☀️ 太阳能方案选型",-1)),l[24]||(l[24]=s("p",null,"无电力覆盖的偏远地区",-1)),l[25]||(l[25]=s("ul",null,[s("li",null,"推荐配置：太阳能供电系统"),s("li",null,"阴雨续航：≥7天"),s("li",null,"通信方式：4G/北斗双模"),s("li",null,"防护等级：IP67")],-1)),a(d,{to:"/solutions#solar",class:"guide-link"},{default:c(()=>[...l[22]||(l[22]=[p("查看方案 →",-1)])]),_:1})])])])]),s("section",cs,[s("div",ps,[s("div",gs,[l[29]||(l[29]=s("h2",null,"还有其他问题？",-1)),l[30]||(l[30]=s("p",null,"我们的技术团队随时为您解答",-1)),s("div",vs,[a(d,{to:"/contact",class:"btn btn-primary"},{default:c(()=>[...l[27]||(l[27]=[p("联系我们",-1)])]),_:1}),l[28]||(l[28]=s("a",{href:"tel:400-888-8888",class:"btn btn-outline"},"电话咨询",-1))])])])])])}}},fs=V(ms,[["__scopeId","data-v-50ddc531"]]);export{fs as default};
