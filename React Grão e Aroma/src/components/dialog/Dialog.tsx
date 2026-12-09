import './Dialog.css';

interface DialogProps {
  title: string;
  mostrar: boolean;
  mensagem: string;
  textoConfirmar: string;
  textoCancelar: string;
  aoConfirmar: () => void;
  aoFechar: () => void;
}

function Dialog({
  title,
  mostrar,
  mensagem,
  textoConfirmar,
  textoCancelar,
  aoConfirmar,
  aoFechar,
}: DialogProps) {
  if (!mostrar) return null;

  return (
    <div className="dialog_overlay" onClick={aoFechar}>
      <div className="dialog_box" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        <p>{mensagem}</p>
        <div className="dialog_acoes">
          <button
            type="button"
            className="dialog_btn_cancelar"
            onClick={aoFechar}
          >
            {textoCancelar}
          </button>
          <button
            type="button"
            className="dialog_btn_confirmar"
            onClick={aoConfirmar}
          >
            {textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dialog;