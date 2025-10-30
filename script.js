(function(){
  const display = document.getElementById('display');
  const history = document.getElementById('history');
  const buttonsContainer = document.getElementById('buttons');
  const themeToggle = document.getElementById('theme-toggle');
  let current = '';

  function update(){
    display.value = current || '0';
  }

  function safeEval(expr){
    if(!/^[0-9+\-*/().%\s]+$/.test(expr)) return 'Error';
    try{
      expr = expr.replace(/%/g, '/100');
      const result = Function('return (' + expr + ')')();
      if(result === Infinity || Number.isNaN(result)) return 'Error';
      return Math.round((result + Number.EPSILON) * 100000000) / 100000000;
    }catch(e){
      return 'Error';
    }
  }

  buttonsContainer.addEventListener('click', (e)=>{
    const btn = e.target.closest('button');
    if(!btn) return;
    const val = btn.getAttribute('data-value');
    const action = btn.getAttribute('data-action');

    if(action === 'clear'){
      current = '';
      history.textContent = '';
      update();
      return;
    }
    if(action === 'del'){
      current = current.slice(0, -1);
      update();
      return;
    }
    if(action === 'equals'){
      if(!current) return;
      const res = safeEval(current);
      history.textContent = current + ' =';
      current = (res === 'Error') ? '' : String(res);
      update();
      return;
    }
    if(val){
      const lastChar = current.slice(-1);
      const ops = ['+','-','*','/','.','%'];
      if(ops.includes(val) && ops.includes(lastChar)){
        current = current.slice(0, -1) + val;
      } else {
        current += val;
      }
      update();
    }
  });

  window.addEventListener('keydown', (e)=>{
    const k = e.key;
    if(/^[0-9]$/.test(k) || ['+','-','*','/','(',')','.','%'].includes(k)){
      current += k;
      update();
    } else if(k === 'Enter'){
      e.preventDefault();
      if(!current) return;
      const res = safeEval(current);
      history.textContent = current + ' =';
      current = (res === 'Error') ? '' : String(res);
      update();
    } else if(k === 'Backspace'){
      current = current.slice(0, -1);
      update();
    } else if(k.toLowerCase() === 'c'){
      current = '';
      history.textContent = '';
      update();
    }
  });

  themeToggle.addEventListener('click', ()=>{
    document.body.classList.toggle('dark');
    if(document.body.classList.contains('dark')) themeToggle.textContent = '☀️';
    else themeToggle.textContent = '🌓';
  });

  update();
})();
