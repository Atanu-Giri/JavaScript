const insert = document.querySelector('.key-details');

window.addEventListener('keydown', function(e) {
    insert.innerHTML = `<diV>
    <table border="1 sf">
  <tr>
    <th>key</th>
    <th>key code</th>
    <th>code</th>
  </tr>
  <tr>
    <td>${e.key === ' ' ? 'space' : e.key}</td>
    <td>${e.keyCode}</td>
    <td>${e.code }</td>
  </tr>
</table>
</div>
    `;
})