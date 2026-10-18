(function(root){
const MIN=-(1n<<63n),MAX=(1n<<63n)-1n;
function checked(v){if(typeof v==='bigint'?(v<MIN||v>MAX):!Number.isFinite(v))throw Error('超出计算范围');return v}
function parse(s,base,integer){s=s.trim().replaceAll('−','-');if(!integer){if(!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(s))throw Error('请输入有效数字');return checked(Number(s))}let sign=1n;if(/^[+-]/.test(s)){if(s[0]==='-')sign=-1n;s=s.slice(1)}const prefix=s.slice(0,2).toLowerCase();if(['0x','0o','0b'].includes(prefix)){base={ '0x':16,'0o':8,'0b':2}[prefix];s=s.slice(2)}if(!s)throw Error('请输入数字');let v=0n;for(const d of s.toUpperCase()){const n='0123456789ABCDEF'.indexOf(d);if(n<0||n>=base)throw Error('数字不符合当前进制');v=v*BigInt(base)+BigInt(n)}return checked(v*sign)}
function evaluate(tokens,integer){const a=[...tokens];if(!a.length)return integer?0n:0;for(let i=1;i<a.length;){if(a[i]==='×'||a[i]==='÷'){if(a[i]==='÷'&&a[i+1]==(integer?0n:0))throw Error('不能除以零');const v=checked(a[i]==='×'?a[i-1]*a[i+1]:a[i-1]/a[i+1]);a.splice(i-1,3,v)}else i+=2}let v=a[0];for(let i=1;i<a.length;i+=2)v=checked(a[i]==='+'?v+a[i+1]:v-a[i+1]);return v}
const api={parse,evaluate,checked,MIN,MAX};if(typeof module!=='undefined')module.exports=api;else root.Calc=api;
})(globalThis);
