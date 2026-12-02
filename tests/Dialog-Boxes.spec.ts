import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('/')
    //1. Select the PET TYPES menu item in the navigation bar
    await page.getByText('PET TYPES').click()
})

test('Add and delete pet type', async ({ page }) => {
    // 2. On the "Pet Types" page, add an assertion of the "Pet Types" text displayed above the table with the list of pet types
    await expect(page.getByRole('heading', { name: 'Pet Types' })).toHaveText('Pet Types')
    // 3. Click on the "Add" button
    await page.getByRole('button', { name: 'Add' }).click()
    // 4. Add assertions of "New Pet Type" section title, "Name" header for the input field and the input field is visible
    await expect(page.getByRole('heading', { name: 'New Pet Type' })).toHaveText('New Pet Type')
    await expect(page.locator('label')).toHaveText('Name')
    await expect(page.locator('#name')).toBeVisible()
    // 5. Add a new pet type with the name "pig" and click "Save" button
    await page.locator('#name').fill('pig')
    await page.getByRole('button', { name: 'Save' }).click()
    // 6. Add an assertion that the last item in the list of pet types has the value of "pig"
    const lastPetTypeRow = page.locator('table tr').last()
    await expect(lastPetTypeRow.getByRole('textbox')).toHaveValue('pig')
    // 7. Click on the "Delete" button for the "pig" pet type
    // 8. Add an assertion to validate the message of the dialog box "Delete the pet type?"
    // 9. Click on the OK button on the dialog box
    page.on('dialog', dialog => {
        console.log(dialog.message());
        expect(dialog.message()).toEqual('Delete the pet type?')
        dialog.accept()
    })
    await lastPetTypeRow.getByRole('button', { name: 'Delete' }).click()




    // 10. Add an assertion that the last item in the list of pet types is not the "pig"


})