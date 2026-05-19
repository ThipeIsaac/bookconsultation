import Modal from 'react-modal';
import React from 'react';
import Calendar from '../Components/Calendar';

Modal.setAppElement('#root');

function LecturePage(){

    return(

        <Calendar />
    );
}

export default LecturePage;