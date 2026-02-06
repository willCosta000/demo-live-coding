import {createCustomElement} from '@servicenow/ui-core';
import snabbdom from '@servicenow/ui-renderer-snabbdom';
import styles from './styles.scss';

const view = (state, dispatch) => {
	const {label} = state.properties;

	return (
		<div className='texto'>
			Olá, {label}

			<button on-click={()=> dispatch('BUTTON#CLICKED', {texto: 'Botão clicado'})}>Click aqui</button>
		</div>
	);
}

createCustomElement('x-1891682-demo-component', {
	renderer: {type: snabbdom},
	view,
	styles,
	properties:{
		label: {
			default: 'Meu primeiro componente'
		}
	},
	actionHandlers:{
		'BUTTON#CLICKED': ({action, dispatch}) =>{
			const texto = action.payload.texto;
			dispatch('EVENT_BUTTON_CLICKED', {texto: texto});
		}
	}
});


/*
{
    "type": "BUTTON#CLICKED",
    "payload": {
        "texto": "Botão clicado"
    },
    "error": null,
    "meta": {
        "SCHEDULE_IMMEDIATELY_DO_NOT_USE_OR_YOU_WILL_BE_IMMEDIATELY_FIRED": true,
        "id": "l3hsduepw1gg-2",
        "event": {
            "isTrusted": false
        }
    }
}*/