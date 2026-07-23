// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div className="pipeline-toolbar">
            <div className="pipeline-toolbar__title">Pipeline Builder</div>
            <div className="pipeline-toolbar__nodes">
                <DraggableNode type='customInput' label='Input' category='input' />
                <DraggableNode type='llm' label='LLM' category='llm' />
                <DraggableNode type='customOutput' label='Output' category='output' />
                <DraggableNode type='text' label='Text' category='text' />
                <DraggableNode type='math' label='Math' category='math' />
                <DraggableNode type='filter' label='Filter' category='filter' />
                <DraggableNode type='delay' label='Delay' category='delay' />
                <DraggableNode type='conditional' label='Conditional' category='conditional' />
                <DraggableNode type='note' label='Note' category='note' />
            </div>
        </div>
    );
};
