var colors = require('colors');
var fs = require('fs');
var ws_server = require('./ws_server.js');



//  ASSET MEDIA HANDLER HERE
var available_runners = [];
var pepsi_sounds = [];
var princess_sounds = [];
var rng_candidates = [];
var exterminate_cycle = { queue: [], last_played: null };
var pepsi_cycle = { queue: [], last_played: null };
var princess_cycle = { queue: [], last_played: null };

var shuffle_items = function(items) {
	var shuffled = items.slice();
	for (var i = shuffled.length - 1; i > 0; i--) {
		var j = Math.floor(Math.random() * (i + 1));
		var tmp = shuffled[i];
		shuffled[i] = shuffled[j];
		shuffled[j] = tmp;
	}
	return shuffled;
};

var next_cycle_item = function(source_items, cycle_state) {
	if (!cycle_state.queue.length) {
		cycle_state.queue = shuffle_items(source_items);
	}
	var next_item = cycle_state.queue.shift();
	cycle_state.last_played = next_item;
	return next_item;
};

(function init_runner_data() {
	available_runners = fs.readdirSync('web/sprites/').filter(function(val) {
		return (val.indexOf('-running.gif') != -1);
	});
	console.log(available_runners);
})();

(function init_exterminate_audio() {
	exterminate_sounds = fs.readdirSync('web/audio/exterminate/').filter(function(val) {
		return (val.indexOf('.mp3') != -1);
	});
	next_cycle_item(exterminate_sounds, exterminate_cycle);
	console.log(exterminate_sounds);
})();
(function init_pepsi_audio() {
	pepsi_sounds = fs.readdirSync('web/audio/pepsi/').filter(function(val) {
		return (val.indexOf('.mp3') != -1);
	});
	next_cycle_item(pepsi_sounds, pepsi_cycle);
	console.log(pepsi_sounds);
})();
(function init_princess_audio() {
	princess_sounds = fs.readdirSync('web/audio/peach/').filter(function(val) {
		return (val.indexOf('.wav') != -1);
	});
	next_cycle_item(princess_sounds, princess_cycle);
	console.log(princess_sounds);
})();

var play_audio = function(soundfile) {
	ws_server.send({
		action: 'play_audio',
		data: soundfile,
	});
};

module.exports = {

	'!airhorn': function() {
		play_audio('airhorn.mp3');
	},
	'!alien': () => { play_audio('alien.mp3'); },
	'!allnoobs': () => { play_audio('allnoobs.mp3'); },

	'!asshole': function() {
		play_audio('asshole.mp3');
	},

	'!asteroids': function() {
		play_audio('asteroids.mp3');
	},

	'!bangbang': function() {
		play_audio('bangbang.mp3');
	},
	'!bake': () => { play_audio('bake.mp3'); },
	'!bat': () => { play_audio('bat.mp3'); },
	'!believe': function() {
		play_audio('believe.mp3');
	},

	'!biteme': function() {
		play_audio('biteme.mp3');
	},

	'!bowl': function() {
		play_audio('bowl.mp3');
	},
	'!butts': () => { play_audio('butts.mp3'); },

	'!california': function() {
		play_audio('california.mp3');
	},
	'!clumsy': () => { play_audio('clumsy.mp3'); },
	'!coffee': () => { play_audio('coffee.mp3'); },
	'!condorman': () => { play_audio('condorman.mp3'); },
	'!cowabunga': function() {
		play_audio('cowabunga.mp3');
	},
	
	'!daytona': function() {
		play_audio('daytona.mp3');
	},
	
	'!deadoralive': function() { play_audio('deadoralive.mp3');	},
	'!dollar': function() {	play_audio('dollar.mp3'); },
	'!donald': () => { play_audio('donald.mp3'); },
	'!douche': () => { play_audio('douche.mp3'); },
	'!dropit': function() {	play_audio('dropit.mp3'); },
	'!duckula': () => { play_audio('duckula.mp3'); },
	'!elstinko': () => { play_audio('elstinko.mp3'); },
	'!exterminate': function(words) {
		var audio_file = next_cycle_item(exterminate_sounds, exterminate_cycle);
		log = 'exterminate audio ' + audio_file + ' played';
		console.log(log.red);
		play_audio('exterminate/' + audio_file);
	},
	'!flaky': () => { play_audio('flaky.mp3'); },
	'!flesh': () => { play_audio('flesh.mp3'); },
	'!flipthefuck': function() {
		play_audio('flipthefuck.mp3');
	},
	'!floppies': () => { play_audio('floppies.mp3'); },
	'!flute': () => { play_audio('flute.mp3'); },
	
	'!fork': function() {
		play_audio('fork.mp3');
	},
	'!fun': () => { play_audio('fun.mp3'); },
	
	'!gadget': () => { play_audio('gadget.mp3'); },
	'!gameover': function() {
		play_audio('gameover.mp3');
	},
	'!ghost': () => { play_audio('ghost.mp3'); },
	
	'!goingon': function() {
		play_audio('goingon.mp3');
	},
	
	'!goofy': function() {
		play_audio('goofy.mp3');
	},
	'!huck': () => { play_audio('huck.mp3'); },
	
	'!iknow': () => { play_audio('iknow.mp3'); },
	'!ilikeit': function() { play_audio('ilikeit.mp3'); },

	'!iwon': function() {
		play_audio('iwon.mp3');
	},
	
	'!hero': function() {
		play_audio('hero.mp3');
	},
	
	'!jc': () => { play_audio('jc.mp3'); },
	
	'!laser': () => { play_audio('laser.mp3'); },
	'!lazer': () => { play_audio('laser.mp3'); },
	
	'!letsago': function() {
		play_audio('letsago.mp3');
	},
	'!life': () => { play_audio('life.mp3'); },
	
	'!lo': function() {
		play_audio('lo.mp3');
	},
	'!loddy': () => { play_audio('loddy.mp3'); },
	'!mattszon': function() {
		play_audio('mattszon.mp3');
	},
	
	'!mattzson': () => { play_audio('mattszon.mp3'); },
	'!mattszon': () => { play_audio('mattszon.mp3'); },
	'!mattson': () => { play_audio('mattszon.mp3'); },

	'!monster': function() {
		play_audio('zeldamonster.mp3');
	},
	'!mouth': () => { play_audio('mouth.mp3'); },
	
	'!myboy': function() {
		play_audio('myboy.mp3');
	},
	
	'!nuts': function() {
		play_audio('nuts.mp3');
	},
	
	'!ohno': function() {
		play_audio('ohno.mp3');
	},
	
	'!pace': function() {
		play_audio('wrp.mp3');
	},
	'!pats': () => { play_audio('pats.mp3'); },
	
	'!pepsi': function(words) {
		var audio_file = next_cycle_item(pepsi_sounds, pepsi_cycle);
		log = 'pepsi audio ' + audio_file + ' played';
		console.log(log.red);
		play_audio('pepsi/' + audio_file);
	},

	'!pizzaball': function() {
		play_audio('pizzaball.mp3');
	},

	'!princess': function(words) {
		var audio_file = next_cycle_item(princess_sounds, princess_cycle);
		log = 'princess audio ' + audio_file + ' played';
		console.log(log.red);
		play_audio('peach/' + audio_file);
	},

	'!queeblo': () => { play_audio('queeblo.mp3'); },
	'!rng': function(words, context) {
		var chosen_command = rng_candidates[Math.floor(Math.random() * rng_candidates.length)];
		if (context && typeof context.reply === 'function') {
			context.reply(chosen_command);
		}
	},

	'!rnr': () => { play_audio('rnr.mp3'); },
	
	'!runner': function(words) {
		var runner_name = available_runners[Math.floor(Math.random() * available_runners.length)];
		runner_name = runner_name.substr(0, runner_name.indexOf('-'));
		log = 'runner ' + runner_name + ' added';
		console.log(log.red);
		ws_server.send({
			action: 'spawn_runner',
			data: runner_name,
		});
	},
	'!siren': () => { play_audio('siren.mp3'); },
	'!smoko': () => { play_audio('smoko.mp3'); },

	'!space': () => { play_audio('space.mp3'); },
	'!spaceghost': () => { play_audio('spaceghost.mp3'); },
	'!squirt': () => { play_audio('squirt.mp3'); },
	'!takeabite': () => { play_audio('takeabite.mp3'); },
	'!tardis': () => { play_audio('tardis.mp3'); },
	'!this': function(words) {
		dick_size = parseInt(words[1]);
		if (!Number.isInteger(dick_size)) dick_size = 6;
		if (dick_size < 2) dick_size = 2;
		if (dick_size > 253) dick_size = 253;
		var dick_out = '8' + Array(dick_size).join('=') + 'D';
		console.log(dick_out.rainbow);
		ws_server.send({
			action: 'dick_this',
			data: dick_out,
		});
	},

	'!pixel': () => { play_audio('pixel.mp3'); },
	'!urine': () => { play_audio('urine.mp3'); },
	'!wilhelm': () => { play_audio('wilhelm.mp3'); },

	'!xfiles': function() {
		play_audio('xfiles.mp3');
	},
	
	'!ydontu': function() {
		play_audio('ydontu.mp3');
	},
	
};

rng_candidates = Object.keys(module.exports).filter(function(command_name) {
	return command_name !== '!rng' && typeof module.exports[command_name] === 'function';
});
