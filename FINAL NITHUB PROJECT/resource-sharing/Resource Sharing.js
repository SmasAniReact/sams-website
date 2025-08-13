// script.js

document.getElementById('upload-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const resourceName = document.getElementById('resource-name').value;
    const resourceCategory = document.getElementById('resource-category').value;
    const resourceFile = document.getElementById('resource-file').files[0];
    
    if (resourceFile) {
        // Create a resource object
        const resource = {
            name: resourceName,
            category: resourceCategory,
            fileName: resourceFile.name,
            fileURL: URL.createObjectURL(resourceFile)
        };
        
        // Add resource to the list
        addResourceToList(resource);
        
        // Clear the form
        document.getElementById('upload-form').reset();
    }
});

function addResourceToList(resource) {
    const resourcesList = document.getElementById('resources-list');
    
    const resourceElement = document.createElement('div');
    resourceElement.className = 'resource-item';
    resourceElement.innerHTML = `
        <h3>${resource.name}</h3>
        <p>Category: ${resource.category}</p>
        <a href="${resource.fileURL}" download="${resource.fileName}">Download ${resource.fileName}</a>
    `;
    
    resourcesList.appendChild(resourceElement);
}

// Search functionality
document.getElementById('search-button').addEventListener('click', function() {
    const searchKeyword = document.getElementById('search-input').value.toLowerCase();
    const resourceItems = document.querySelectorAll('.resource-item');
    
    resourceItems.forEach(item => {
        const title = item.querySelector('h3').textContent.toLowerCase();
        const category = item.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchKeyword) || category.includes(searchKeyword)) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
});
