describe('DEBUG COMPLETO', () => {
  it('Mostrar toda a estrutura da página', () => {
    cy.visit('/')
    
    
    cy.document().then((doc) => {
      console.log('=== HTML COMPLETO DA PÁGINA ===')
      console.log(doc.documentElement.outerHTML)
    })
    
   
    cy.get('body').then(($body) => {
      console.log('=== TODOS OS INPUTS ===')
      $body.find('input').each((index, input) => {
        console.log(`Input ${index}:`, {
          type: input.type,
          placeholder: input.placeholder,
          name: input.name,
          id: input.id,
          value: input.value
        })
      })
      
      console.log('=== TODOS OS BOTÕES ===')
      $body.find('button, [role="button"], input[type="button"], input[type="submit"]').each((index, btn) => {
        console.log(`Botão ${index}:`, {
          tag: btn.tagName,
          type: btn.type,
          text: btn.textContent?.trim(),
          innerHTML: btn.innerHTML,
          disabled: btn.disabled
        })
      })
    })
  })
})