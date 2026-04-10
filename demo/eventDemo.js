import {EventEmiter} from 'event';

const myEmitter = new EventEmiter()

function greet(name) {
    console.log('helo ' + name)
};

function goodbye(name){
    console.log('goodbye '+ name)
};

// Register event listeners
myEmitter.on('greet', greet);
myEmitter.on('goodbye', goodbye);

// emit event 
myEmitter.emit('greet', 'Ope');
myEmitter.emit('goodbye', 'Ope');

// error handling
myEmitter.on('error', (err)=> console.log('An error occured' + err))

// simulate the error
myEmitter.emit('error', new Error('something went wrong'))