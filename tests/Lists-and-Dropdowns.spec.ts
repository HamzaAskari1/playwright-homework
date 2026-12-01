import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  //1. Select the PET TYPES menu item in the navigation bar
  await page.getByText('Owners').click()
  await page.getByText('Search').click()
  await expect(page.getByRole('heading')).toHaveText('Owners')
})

test.describe('Assignment 3 - Lists and Dropdowns', () => {

  test('Validate selected pet types from the list', async ({ page }) => {
    // 1. Select the OWNERS menu item in the navigation bar and then select "Search" from the drop-down menu
    // 2. Add assertion of the "Owners" text displayed 
    //covered in before Each
    // 3. Select the first owner, "George Franklin", I have used link since html tag has <a> 
    await page.getByRole('link', { name: 'George Franklin' }).click()
    // 4. Add the assertion for the owner "Name", the value "George Franklin" is displayed
    const ownerName = page.getByRole('row').filter({ has: page.getByRole('rowheader', { name: 'Name' }) }).getByRole('cell')
    await expect(ownerName).toHaveText('George Franklin')
    // I have also this shorter version but uses class locator instead of visual locator
    await expect(page.locator('.ownerFullName')).toHaveText('George Franklin')
    // 5. In the "Pets and Visits" section, click on "Edit Pet" button for the pet with the name "Leo"
    await page.locator('tr td', { hasText: 'Leo' }).getByRole('button', { name: 'Edit Pet' }).click()
    // 6. Add assertion of "Pet" text displayed as a header on the page
    await expect(page.getByRole('heading')).toHaveText('Pet')
    // 7. Add the assertion "George Franklin" name is displayed in the "Owner" field
    await expect(page.locator('#owner_name')).toHaveValue('George Franklin')
    // 8. Add the assertion that the value "cat" is displayed in the "Type" field 
    await expect(page.locator('#type1')).toHaveValue('cat')
    // 9. Using a loop, select the values from the drop-down one by one, and add the assertion that every selected value from the drop-down is displayed in the "Type" field
    const pettypes = await page.locator('#type option').allTextContents();
    for (const pettype of pettypes) {
      await page.getByRole('combobox').selectOption(pettype)
      await expect(page.getByLabel('Type')).toHaveValue(pettype)
    }
  })

  test('Validate the pet type update', async ({ page }) => {
    // 1. Select the OWNERS menu item in the navigation bar and then select "Search" from the drop-down menu
    // 2. Add assertion of the "Owners" text displayed
    //covered in before Each
    // 3. Select the owner "Eduardo Rodriquez", I have used link since html tag has <a> 
    await page.getByRole('link', { name: 'Eduardo Rodriquez' }).click()
    // 4. In the "Pets and Visits" section, click on "Edit Pet" button for the pet with the name "Rosy"
    const rosyEditPetButton = page.getByRole('cell').filter({ has: page.getByText('Rosy') }).getByRole('button', { name: 'Edit Pet' })
    await rosyEditPetButton.click()
    // 5. Add the assertion that the name "Rosy" is displayed in the input field "Name"
    await expect(page.getByRole('textbox', { name: 'name' })).toHaveValue('Rosy')
    // 6. Add the assertion the value "dog" is displayed in the "Type" field 
    await expect(page.locator('#type1')).toHaveValue('dog')
    // 7. From the drop-down menu, select the value "bird"
    await page.getByRole('combobox').selectOption('bird')
    // 8. On the "Pet details" page, add the assertion the value "bird" is displayed in the "Type" field as well as drop-down input field
    await expect(page.getByLabel('Type')).toHaveValue('bird')
    // 9. Select the "Update Pet" button
    await page.getByRole('button', { name: 'Update Pet' }).click()
    // 10. On the "Owner Information" page, add the assertion that the pet "Rosy" has a new value of the Type "bird"
    const rosyPetType = page.locator('app-pet-list', { has: page.locator('dt:text-is("Name") + dd:text-is("Rosy")') }).locator('dt:text-is("Type") + dd')
    await expect(rosyPetType).toHaveText('bird')
    // 11. Select the "Edit Pet" button one more time, and perform steps 6-10 to revert the selection of the pet type "bird" to its initial value "dog"
    await rosyEditPetButton.click()
    await expect(page.locator('#type1')).toHaveValue('bird')
    await page.getByRole('combobox').selectOption('dog')
    await expect(page.locator('#type1')).toHaveValue('dog')
    await page.getByRole('button', { name: 'Update Pet' }).click()
    await expect(rosyPetType).toHaveText('dog')
  })
})  