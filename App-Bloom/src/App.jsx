import { useMemo, useState } from "react";
import { RiHomeLine } from "react-icons/ri";
import { RiChat1Line } from "react-icons/ri";
import { RiBookLine } from "react-icons/ri";
import { RiMentalHealthLine } from "react-icons/ri";
import { HiOutlineBell } from "react-icons/hi";
import { PiPersonArmsSpreadBold } from "react-icons/pi";
import { RiHeart3Line } from "react-icons/ri";
import { GoPerson } from "react-icons/go";
import { PiFlowerLotus } from "react-icons/pi";
import { PiFlowerLotusLight } from "react-icons/pi";
export default function App() {
  const [screen, setScreen] = useState("home");
  const [appTab, setAppTab] = useState("home");
  const [diaryText, setDiaryText] = useState("");
  const [savedMessage, setSavedMessage] = useState("");

  const styles = useMemo(
    () => `
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: Arial, Helvetica, sans-serif;
        background: linear-gradient(180deg, #eaf6ff 0%, #f9fcff 100%);
      }
      button, input, textarea { font: inherit; }

      .app-bg {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
      }

      .card {
        width: 100%;
        max-width: 410px;
        background: rgba(255,255,255,0.92);
        border-radius: 34px;
        padding: 34px 28px;
        text-align: center;
        box-shadow: 0 18px 55px rgba(132, 172, 201, 0.23);
      }

      .logo {
        width: 112px;
        height: 112px;
        object-fit: contain;
        display: block;
        margin: 0 auto 18px;
      }

      h1, h2, h3, p { margin: 0; }

      h1 {
        font-size: 48px;
        color: #19324d;
        margin-bottom: 10px;
      }

      h2 {
        color: #19324d;
        font-size: 34px;
        margin-bottom: 10px;
      }

      .main-title {
        color: #19324d;
        font-size: 22px;
        font-weight: 700;
      }

      .subtitle, .screen-subtitle {
        color: #5d7792;
        line-height: 1.5;
      }

      .screen-subtitle {
        margin-bottom: 20px;
      }

      .buttons, .form {
        display: flex;
        flex-direction: column;
        gap: 12px;
        margin-top: 26px;
      }

      input, textarea {
        width: 100%;
        border: 1px solid #d6e6f3;
        border-radius: 18px;
        background: #ffffff;
        padding: 14px 16px;
        outline: none;
        color: #29415a;
      }

      input:focus, textarea:focus {
        border-color: #8dd4f6;
        box-shadow: 0 0 0 4px rgba(141, 212, 246, 0.18);
      }

      textarea {
        min-height: 160px;
        resize: none;
      }

      .primary-btn, .secondary-btn, .back-btn, .soft-btn {
        border: none;
        cursor: pointer;
        transition: 0.2s ease;
      }

      .primary-btn {
        width: 100%;
        background: linear-gradient(180deg, #86d5fa 0%, #69c4ef 100%);
        color: #173754;
        font-weight: 700;
        padding: 14px 18px;
        border-radius: 18px;
        box-shadow: 0 8px 20px rgba(92, 191, 235, 0.22);
      }

      .primary-btn:hover, .feature-card:hover, .soft-btn:hover {
        transform: translateY(-2px);
      }

      .secondary-btn {
        width: 100%;
        background: #fff;
        border: 1px solid #bfd5e6;
        color: #44627f;
        padding: 14px 18px;
        border-radius: 18px;
        font-weight: 600;
      }

      .back-btn {
        margin-top: 18px;
        background: transparent;
        color: #6d8399;
      }

      .phone-shell {
        width: 100%;
        max-width: 420px;
        background: #dff2fd;
        border-radius: 38px;
        padding: 18px;
        box-shadow: 0 18px 55px rgba(132, 172, 201, 0.23);
      }

      .home-top {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 18px;
      }

      .hello-text {
        color: #79b5d8;
        font-size: 26px;
        font-weight: 800;
        margin-bottom: 6px;
      }

      .sub-hello {
        color: #55758f;
        font-size: 15px;
      }

      .mini-logo-wrap {
        width: 52px;
        height: 52px;
        border-radius: 50%;
        background: rgba(255,255,255,0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 8px 18px rgba(117, 163, 194, 0.16);
      }

      .mini-logo, .nav-logo {
        width: 28px;
        height: 28px;
        object-fit: contain;
      }

      .welcome-card {
        background: #fff7e8;
        border-radius: 24px;
        padding: 22px 18px;
        margin-bottom: 18px;
        box-shadow: 0 10px 24px rgba(169, 166, 147, 0.08);
      }

      .welcome-card h2 {
        font-size: 20px;
        text-align: left;
        margin: 0;
      }

      .home-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 14px;
      }

      .feature-card {
        background: rgba(255,255,255,0.96);
        border: none;
        border-radius: 24px;
        min-height: 150px;
        padding: 18px 14px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;
        text-align: center;
        box-shadow: 0 10px 24px rgba(117, 163, 194, 0.12);
      }

      .feature-card span {
        color: #1f3650;
        font-weight: 700;
        line-height: 1.25;
      }

      .feature-icon {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: #bfe8fa;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 28px;
      }

      .app-quote {
        margin-top: 16px;
      }

      .quote-box {
        background: rgba(255,255,255,0.96);
        color: #617c96;
        text-align: center;
        padding: 16px;
        border-radius: 22px;
        box-shadow: 0 10px 24px rgba(117, 163, 194, 0.10);
      }

      .bottom-nav {
        margin-top: 18px;
        position: relative;
        background: rgba(255,255,255,0.98);
        border-radius: 24px;
        padding: 18px 22px 14px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: #9ab1c3;
        font-size: 22px;
        box-shadow: 0 10px 24px rgba(117, 163, 194, 0.10);
      }

      .nav-center {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: #8fd7f6;
        border: none;
        position: absolute;
        left: 50%;
        top: 0;
        transform: translate(-50%, -34%);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 12px 20px rgba(96, 187, 229, 0.30);
        cursor: pointer;
      }

      .inner-page {
        padding-top: 16px;
      }

      .back-link {
        background: rgba(255,255,255,0.95);
        border: none;
        border-radius: 14px;
        color: #59748d;
        padding: 10px 14px;
        margin-bottom: 14px;
        font-weight: 600;
        box-shadow: 0 8px 18px rgba(117, 163, 194, 0.12);
        cursor: pointer;
      }

      .inner-card {
        background: rgba(255,255,255,0.96);
        border-radius: 28px;
        padding: 24px 20px;
        text-align: center;
        box-shadow: 0 10px 24px rgba(117, 163, 194, 0.12);
      }

      .inner-card h2 {
        font-size: 28px;
        margin-bottom: 8px;
      }

      .inner-content {
        margin-top: 16px;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .info-card {
        background: rgba(255,255,255,0.96);
        border-radius: 22px;
        padding: 18px 18px;
        color: #4c6780;
        line-height: 1.55;
        box-shadow: 0 10px 24px rgba(117, 163, 194, 0.10);
      }

      .info-card h3 {
        color: #1e3650;
        font-size: 22px;
        margin: 8px 0 8px;
      }

      .small-label {
        color: #7b97b0;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.3px;
      }

      .soft-btn {
        width: 100%;
        border-radius: 20px;
        background: rgba(255,255,255,0.96);
        color: #45627d;
        padding: 16px 18px;
        text-align: left;
        box-shadow: 0 10px 24px rgba(117, 163, 194, 0.10);
      }

      .row-icon {
        margin-right: 10px;
      }

      .full-btn {
        margin-top: 4px;
      }

      .saved-message {
        color: #5f88a0;
        font-size: 14px;
        text-align: center;
      }

      @media (max-width: 480px) {
        .app-bg { padding: 14px; }
        .card, .phone-shell { border-radius: 30px; }
        .home-grid { gap: 12px; }
        .feature-card { min-height: 140px; }
      }
    `,
    []
  );

  return (
    <>
      <style>{styles}</style>
      <div className="app-bg">
        {screen === "home" && <HomeScreen setScreen={setScreen} />}
        {screen === "signup" && <SignupScreen setScreen={setScreen} />}
        {screen === "login" && <LoginScreen setScreen={setScreen} />}
        {screen === "main" && (
          <MainScreen
            setScreen={setScreen}
            appTab={appTab}
            setAppTab={setAppTab}
            diaryText={diaryText}
            setDiaryText={setDiaryText}
            savedMessage={savedMessage}
            setSavedMessage={setSavedMessage}
          />
        )}
      </div>
    </>
  );
}
function HomeScreen({ setScreen }) {
  return (
    <div className="card">
      <img src="/logo.png" alt="Bloom logo" className="logo" />
      <h1>Bloom</h1>
      <p>Um lugar seguro para florescer no seu tempo 💙</p>

      <div className="buttons">
        <button onClick={() => setScreen("signup")} className="primary-btn">
          Criar conta
        </button>

        <button onClick={() => setScreen("login")} className="secondary-btn">
          Já tenho conta
        </button>
      </div>
    </div>
  );
}

function SignupScreen({ setScreen }) {
  return (
    <div className="card">
      <h2>Criar conta</h2>
      <p className="screen-subtitle">Comece seu cantinho no Bloom 🌿</p>
      <div className="form">
        <input type="text" placeholder="Nome" />
        <input type="email" placeholder="E-mail" />
        <input type="password" placeholder="Senha" />
        <button onClick={() => setScreen("main")} className="primary-btn">Criar conta</button>
      </div>
      <button onClick={() => setScreen("home")} className="back-btn">Voltar</button>
    </div>
  );
}

function LoginScreen({ setScreen }) {
  return (
    <div className="card">
      <h2>Entrar</h2>
      <p className="screen-subtitle">Que bom te ver de novo 💙</p>
      <div className="form">
        <input type="email" placeholder="E-mail" />
        <input type="password" placeholder="Senha" />
        <button onClick={() => setScreen("main")} className="primary-btn">Entrar</button>
      </div>
      <button onClick={() => setScreen("home")} className="back-btn">Voltar</button>
    </div>
  );
}

function MainScreen({
  setScreen,
  appTab,
  setAppTab,
  diaryText,
  setDiaryText,
  savedMessage,
  setSavedMessage,
}) {
  if (appTab === "chat") {
    return <ChatScreen setAppTab={setAppTab} />;
  }
  if (appTab === "support") {
    return <SupportScreen setAppTab={setAppTab} />;
  }
  if (appTab === "diary") {
    return (
      <DiaryScreen
        setAppTab={setAppTab}
        diaryText={diaryText}
        setDiaryText={setDiaryText}
        savedMessage={savedMessage}
        setSavedMessage={setSavedMessage}
      />
    );
  }
  if (appTab === "relax") {
    return <RelaxScreen setAppTab={setAppTab} />;
  }

  return (
    <div className="phone-shell">
      <div className="home-top" style={{ justifyContent: "flex-start", gap: "12px" }}>
       <div className="home-text">
        <h3 className="hello-text">Olá, Ana!</h3>
        <p className="sub-hello">Seu cantinho de acolhimento 💙</p>
      </div>

  <div className="lotus-container" style={{ marginLeft: "21px" }}>
    <PiFlowerLotusLight size={60} color="#5fa8d3" />
  </div>
</div>

      <div className="welcome-card">
        <h2 className="main-title">Acolhimento para o seu dia.</h2>
      </div>

      <div className="home-grid">
        <button className="feature-card" onClick={() => setAppTab("chat")}>
          <div className="feature-icon">
             <RiChat1Line size={28}  color="#5fa8d3"/>
          </div>
          <span>Conversar com alguém</span>
        </button>
        <button className="feature-card" onClick={() => setAppTab("support")}>
          <div className="feature-icon">
            <RiMentalHealthLine size={28}  color="#5fa8d3" />
            </div>
          <span>Recursos de apoio</span>
        </button>
        <button className="feature-card" onClick={() => setAppTab("diary")}>
          <div className="feature-icon">
            <RiBookLine size={28}  color="#5fa8d3"/>
          </div>
          <span>Meu diário</span>
        </button>
        <button className="feature-card" onClick={() => setAppTab("relax")}>
          <div className="feature-icon">
          <PiPersonArmsSpreadBold size={28} color="#5fa8d3"/>
            </div>
          <span>Atividades relaxantes</span>
        </button>
      </div>

      <div className="quote-box app-quote">Você não precisa dar conta de tudo hoje 💙</div>

      <div className="bottom-nav">
        <RiHomeLine size={22} color="#7fa9c4" />
        <RiHeart3Line size={22} color="#7fa9c4"/>
        <button className="nav-center" type="button">
          <PiFlowerLotus className="nav-logo" />
        </button>
        <HiOutlineBell size={22} color="#7fa9c4"/>
        <GoPerson size={22} color="#7fa9c4"/>
      </div>

      <button
        onClick={() => {
          setAppTab("home");
          setScreen("home");
        }}
        className="back-btn"
      >
        Sair
      </button>
    </div>
  );
}

function InnerPage({ title, subtitle, children, setAppTab }) {
  return (
    <div className="phone-shell inner-page">
      <button onClick={() => setAppTab("home")} className="back-link">← Voltar</button>
      <div className="inner-card">
        <h2>{title}</h2>
        <p className="screen-subtitle">{subtitle}</p>
      </div>
      <div className="inner-content">{children}</div>
    </div>
  );
}

function ChatScreen({ setAppTab }) {
  return (
    <InnerPage
      title="Conversar com alguém"
      subtitle="Encontre uma conversa leve e acolhedora."
      setAppTab={setAppTab}
    >
      <div className="info-card">
        <div className="small-label">Sugestão do Bloom</div>
        <h3>Garota criativa e gentil</h3>
        <p>Gosta de desenhar, conversar sobre a vida e trocar apoio sem julgamentos.</p>
      </div>
      <button className="primary-btn full-btn">Começar conversa</button>
    </InnerPage>
  );
}

function SupportScreen({ setAppTab }) {
  return (
    <InnerPage
      title="Recursos de apoio"
      subtitle="Pequenos lembretes para o seu dia ficar mais leve."
      setAppTab={setAppTab}
    >
      <button className="soft-btn"><span className="row-icon">💙</span>Respire fundo por 30 segundos.</button>
      <button className="soft-btn"><span className="row-icon">🌿</span>Beba um copo de água e sente um pouquinho.</button>
      <button className="soft-btn"><span className="row-icon">✨</span>Você não precisa resolver tudo hoje.</button>
    </InnerPage>
  );
}

function DiaryScreen({ setAppTab, diaryText, setDiaryText, savedMessage, setSavedMessage }) {
  return (
    <InnerPage
      title="Meu diário"
      subtitle="Escreva como você está se sentindo agora."
      setAppTab={setAppTab}
    >
      <textarea
        value={diaryText}
        onChange={(e) => {
          setDiaryText(e.target.value);
          setSavedMessage("");
        }}
        placeholder="Hoje eu estou me sentindo..."
      />
      <button
        className="primary-btn full-btn"
        onClick={() => setSavedMessage(diaryText ? "Seu texto foi salvo com carinho 💙" : "Escreva algo antes de salvar 🌿")}
      >
        Salvar no diário
      </button>
      {savedMessage ? <div className="saved-message">{savedMessage}</div> : null}
    </InnerPage>
  );
}

function RelaxScreen({ setAppTab }) {
  return (
    <InnerPage
      title="Atividades relaxantes"
      subtitle="Escolha uma pausa carinhosa para agora."
      setAppTab={setAppTab}
    >
      <button className="soft-btn"><span className="row-icon">🫧</span>Respiração guiada</button>
      <button className="soft-btn"><span className="row-icon">🎵</span>Sons calmos</button>
      <button className="soft-btn"><span className="row-icon">🌙</span>Momento de silêncio</button>
    </InnerPage>
  );
}